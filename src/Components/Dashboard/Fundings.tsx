import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import React, { useEffect, useState } from 'react';
import { config } from '../../Config/constants';
import { fetchWithRetry } from '../../Config/utils';
import Error from '../Error';
import Placeholder from '../Placeholder';
import { Chart, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { Box } from '@mui/material';
import { CenteredBox } from '../CenteredBox';
import bigDecimal from 'js-big-decimal';

Chart.register(ArcElement, Tooltip, Legend);

const zero = "0.00";

interface FundingsProps {
  apiKey: string;
  merchantId: string;
}

interface FundingItem {
  id: string;
}

interface FundingDetail {
  financial: {
    netAmount: string;
  };
}

interface FundingTotals {
  net: string;
  transactions: string;
  fees: string;
}

export default function Fundings(props: FundingsProps) {
  const [net, setNet] = useState(zero);
  const [transactions, setTransactions] = useState(zero);
  const [fees, setFees] = useState(zero);
  const [error, setError] = useState(false);
  const [processing, setProcessing] = useState(true);

  // get fundings
  useEffect(() => {
    setError(false);
    setProcessing(true);

    // get yesterdays date
    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayISO = yesterday.toISOString().substring(0, 10);

    const headers: Record<string, string> = {
      'Api-Key': props.apiKey,
      'Accept': 'application/json',
    };
    if (props.merchantId) {
      headers['Merchant-Id'] = props.merchantId;
    }

    // so we know when we're finished calculating
    var count = 0;

    // make api call to get fundings
    fetchWithRetry<FundingItem[]>(config.baseUrl + '/fundings?sort=-funded&fundedAfter=' + yesterdayISO + '&fundedBefore=' + yesterdayISO, {
      method: 'GET',
      headers: headers,
    }).then(fundings => {
      // get all details and sum up the values
      fundings.forEach(funding => {
        count = count + 1;
        const url = config.baseUrl + '/fundings/' + funding.id + "/details";
        fetchWithRetry<FundingDetail[]>(url, {
          method: 'GET',
          headers: {
            'Api-Key': props.apiKey,
            'Accept': 'application/json'
          }
        }).then(details => {
            const totals = calculateTotals(details);
            setNet(n => bigDecimal.add(n, totals.net));
            setTransactions(t => bigDecimal.add(t, totals.transactions));
            setFees(f => bigDecimal.add(f, totals.fees));
            count = count - 1;
            if (count < 1) {
              setProcessing(false);
            }
          })
          .catch(() => { 
            setError(true);
            setProcessing(false);
          });
      });
    })
    .catch(() => { 
      setError(true);
      setProcessing(false);
    });
  }, [props.apiKey, props.merchantId]);

  if (processing) {
    return (<Placeholder />);
  } else if (error) {
    return (<Error />);
  } else {
    return (<FundingCard net={net} transactions={transactions} fees={fees}/>);
  }
}

interface FundingCardProps {
  net: string;
  transactions: string;
  fees: string;
}

function FundingCard(props: FundingCardProps) {
  const theme = useTheme();
  Chart.defaults.color = theme.palette.text.primary;

  const chartData = {
    labels: ['Transactions', 'Deductions'],
    datasets: [
      {
        data: [props.transactions, props.fees],
        backgroundColor: [
          theme.palette.primary.main,
          theme.palette.secondary.light,
        ],
        borderColor: [
          theme.palette.primary.main,
          theme.palette.secondary.light,
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    plugins: {
      legend: {
        position: 'right' as const,
        alignment: 'left'
      }
    }
  };

  return (
    <CenteredBox>
      <Typography component="h2" variant="h6" sx={{width: '100%'}} gutterBottom>
        Yesterday's Funding Summary
      </Typography>
      <Box sx={{display: 'flex', height: '100%', maxWidth: '260px', maxHeight: '150px', margin: '0 auto'}}>
        <Doughnut options={options} data={chartData} style={{maxWidth: '260px', maxHeight: '150px'}}/>
      </Box>
    </CenteredBox>
  );
}

function calculateTotals(fundingDetails: FundingDetail[]): FundingTotals {
  var net = 0;
  var transactions = 0;
  var fees = 0;
  for (var i = 0; i < fundingDetails.length; i++) {
    const netAmount = parseFloat(fundingDetails[i].financial.netAmount);
    net += netAmount;
    if (netAmount > 0) {
      transactions += netAmount
    } else {
      fees += netAmount;
    }
  }

  return {
    net: net.toFixed(2),
    transactions: transactions.toFixed(2),
    fees: fees.toFixed(2),
  };
}

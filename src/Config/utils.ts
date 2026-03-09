import CryptoJS from 'crypto-js';
import { useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';


export function getValueOrDefault<T>(key: string, defaultValue: T): T {
  const rawValue = localStorage.getItem(key);

  if (!rawValue) {
    return defaultValue;
  }

  return isJsonObject(rawValue) ? JSON.parse(rawValue) : (rawValue as unknown as T);
}

function isJsonObject(object: string | null | undefined): boolean {
  if (object === null || object === undefined || object.length === 0) {
      return false;
  }

  if (object[0] === '"' || object[0] === '[' || object[0] === '{') {
    return true;
  }

  return false;
}

export async function fetchWithRetry<T>(url: string, options: RequestInit = {}, attempt: number = 1, waitMillis: number = 500): Promise<T> {
  const maxAttempts = 3;

  const reattempt = (response: Response | unknown): Promise<T> => {
    const nextAttempt = attempt + 1;
    const nextWaitMillis = waitMillis * 2; // increase the wait between each attempt for backoff

    if (nextAttempt <= maxAttempts) {
      return new Promise<void>(res => {
        setTimeout(res, nextWaitMillis);
      }).then(() => {
        return fetchWithRetry<T>(url, options, nextAttempt, nextWaitMillis); 
      });
    } else {
      return Promise.reject(response);
    }
  }

  return fetch(url, options).then(response => {
    if (response.ok) {
      return response.json() as Promise<T>;
    } else { // for any 4x / 5x errors such as 429
      return reattempt(response);
    }
  }).catch(rejected => { // for any network errors
    return reattempt(rejected);
  });
}

export function withSignature(apiKey: string, secretKey: string, method: string, body: unknown, exec: (options: RequestInit) => void): void {
  var ClientRequestId = uuidv4();
  var time = new Date().getTime();
  var requestBody = JSON.stringify(body);
  if (method === 'GET') {
    requestBody = '';
  }  
  const messageSignatureString = apiKey + ClientRequestId + time + requestBody;
  const messageSignature = CryptoJS.HmacSHA256(messageSignatureString, secretKey);
  const messageSignatureBase64 = CryptoJS.enc.Base64.stringify(messageSignature);

  var options: RequestInit = {
    method: method,
    headers: {
      "Content-Type": "application/json",
      "Client-Request-Id": ClientRequestId,
      "Api-Key": apiKey,
      "Timestamp": time.toString(),
      "Message-Signature": messageSignatureBase64
    },
  };

  if (method !== 'GET') {
    options.body = requestBody;
  }

  exec(options);
}

interface WindowDimensions {
  width: number;
  height: number;
}

function getWindowDimensions(): WindowDimensions {
  const { innerWidth: width, innerHeight: height } = window;
  return {
    width,
    height
  };
}

export default function useWindowDimensions(): WindowDimensions {
  const [windowDimensions, setWindowDimensions] = useState<WindowDimensions>(getWindowDimensions());

  useEffect(() => {
    function handleResize() {
      setWindowDimensions(getWindowDimensions());
    }

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return windowDimensions;
}

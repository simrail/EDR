import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { WindowHistoryAdapter } from "use-query-params/adapters/window";
import { QueryParamProvider } from "use-query-params";
import './i18n';
import 'rc-tooltip/assets/bootstrap_white.css';
// @ts-ignore
import "hacktimer";

import "./pathfinding/data";

declare global {
  interface Window {
    timeRefreshWebWorkerId: number;
    serverTimeRefreshWebWorkerId: number;
    trainsRefreshWebWorkerId: number;
    stationsRefreshWebWorkerId: number;
  }
}

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <QueryParamProvider adapter={WindowHistoryAdapter}>
      <App />
    </QueryParamProvider>
  </React.StrictMode>
);

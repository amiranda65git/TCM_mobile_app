import { EventRegister } from 'react-native-event-listeners';

export const MARKET_SCAN_EVENT = 'marketScanLookup';

export type MarketScanCard = {
  card_id: string;
  card_name: string;
  price_mid: number | null;
  image_small?: string | null;
  edition_name?: string;
  lang?: string | null;
};

export type MarketScanPayload = {
  cards?: MarketScanCard[];
  query?: string;
};

let pending: MarketScanPayload | null = null;
let marketLookup = false;

export function beginMarketScan() {
  marketLookup = true;
}

export function isMarketScanRequest() {
  return marketLookup;
}

export function endMarketScanRequest() {
  marketLookup = false;
}

export function publishMarketScan(payload: MarketScanPayload) {
  pending = payload;
  EventRegister.emit(MARKET_SCAN_EVENT, payload);
}

export function consumeMarketScan(): MarketScanPayload | null {
  const value = pending;
  pending = null;
  return value;
}

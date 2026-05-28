import { useContext } from "react";
import { SmsContext } from "./SmsContext.jsx";

export function useSms() {
  const ctx = useContext(SmsContext);
  if (!ctx) throw new Error("useSms must be used within SmsProvider");
  return ctx;
}
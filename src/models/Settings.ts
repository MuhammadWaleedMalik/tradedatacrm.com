import mongoose, { Schema, Document } from "mongoose";

export interface ISettings extends Document {
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  siteName: string;
}

const SettingsSchema = new Schema<ISettings>(
  {
    contactEmail: { type: String, default: "info@tendata.com" },
    contactPhone: { type: String, default: "(+86) 187 2199 2033" },
    contactAddress: { type: String, default: "Shanghai, China" },
    siteName: { type: String, default: "TradeDataCRM" },
  },
  { timestamps: true }
);

const Settings = mongoose.models.Settings || mongoose.model<ISettings>("Settings", SettingsSchema);
export default Settings;

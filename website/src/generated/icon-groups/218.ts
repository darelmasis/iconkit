import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { FileHtmlIcon } from "iconkit/icons/FileHtmlIcon";
import { FileIcnsIcon } from "iconkit/icons/FileIcnsIcon";
import { FileIcon } from "iconkit/icons/FileIcon";
import { FileImageIcon } from "iconkit/icons/FileImageIcon";
import { FileInvoiceDollarIcon } from "iconkit/icons/FileInvoiceDollarIcon";
import { FileInvoiceIcon } from "iconkit/icons/FileInvoiceIcon";
import { FileJpgIcon } from "iconkit/icons/FileJpgIcon";
import { FileJsIcon } from "iconkit/icons/FileJsIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "FileHtmlIcon": FileHtmlIcon,
  "FileIcnsIcon": FileIcnsIcon,
  "FileIcon": FileIcon,
  "FileImageIcon": FileImageIcon,
  "FileInvoiceDollarIcon": FileInvoiceDollarIcon,
  "FileInvoiceIcon": FileInvoiceIcon,
  "FileJpgIcon": FileJpgIcon,
  "FileJsIcon": FileJsIcon,
};

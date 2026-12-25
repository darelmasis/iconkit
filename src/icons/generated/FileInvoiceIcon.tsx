import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileInvoiceIconLight as FileInvoiceIconLightClassic, FileInvoiceIconRegular as FileInvoiceIconRegularClassic, FileInvoiceIconSolid as FileInvoiceIconSolidClassic, FileInvoiceIconThin as FileInvoiceIconThinClassic } from "../static/classic/f.js";
import { FileInvoiceIconDefault as FileInvoiceIconDefaultDuotone, FileInvoiceIconLight as FileInvoiceIconLightDuotone, FileInvoiceIconRegular as FileInvoiceIconRegularDuotone, FileInvoiceIconThin as FileInvoiceIconThinDuotone } from "../static/duotone/f.js";
import { FileInvoiceIconLight as FileInvoiceIconLightSharp, FileInvoiceIconRegular as FileInvoiceIconRegularSharp, FileInvoiceIconSolid as FileInvoiceIconSolidSharp, FileInvoiceIconThin as FileInvoiceIconThinSharp } from "../static/sharp/f.js";
import { FileInvoiceIconLight as FileInvoiceIconLightSharpDuotone, FileInvoiceIconRegular as FileInvoiceIconRegularSharpDuotone, FileInvoiceIconSolid as FileInvoiceIconSolidSharpDuotone, FileInvoiceIconThin as FileInvoiceIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileInvoiceIconLightClassic,
    "regular": FileInvoiceIconRegularClassic,
    "solid": FileInvoiceIconSolidClassic,
    "thin": FileInvoiceIconThinClassic,
  },
  "duotone": {
    "default": FileInvoiceIconDefaultDuotone,
    "light": FileInvoiceIconLightDuotone,
    "regular": FileInvoiceIconRegularDuotone,
    "thin": FileInvoiceIconThinDuotone,
  },
  "sharp": {
    "light": FileInvoiceIconLightSharp,
    "regular": FileInvoiceIconRegularSharp,
    "solid": FileInvoiceIconSolidSharp,
    "thin": FileInvoiceIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileInvoiceIconLightSharpDuotone,
    "regular": FileInvoiceIconRegularSharpDuotone,
    "solid": FileInvoiceIconSolidSharpDuotone,
    "thin": FileInvoiceIconThinSharpDuotone,
  },
};

export const FileInvoiceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);

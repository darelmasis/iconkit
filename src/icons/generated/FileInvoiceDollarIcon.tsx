import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileInvoiceDollarIconLight as FileInvoiceDollarIconLightClassic, FileInvoiceDollarIconRegular as FileInvoiceDollarIconRegularClassic, FileInvoiceDollarIconSolid as FileInvoiceDollarIconSolidClassic, FileInvoiceDollarIconThin as FileInvoiceDollarIconThinClassic } from "../static/classic/f.js";
import { FileInvoiceDollarIconDefault as FileInvoiceDollarIconDefaultDuotone, FileInvoiceDollarIconLight as FileInvoiceDollarIconLightDuotone, FileInvoiceDollarIconRegular as FileInvoiceDollarIconRegularDuotone, FileInvoiceDollarIconThin as FileInvoiceDollarIconThinDuotone } from "../static/duotone/f.js";
import { FileInvoiceDollarIconLight as FileInvoiceDollarIconLightSharp, FileInvoiceDollarIconRegular as FileInvoiceDollarIconRegularSharp, FileInvoiceDollarIconSolid as FileInvoiceDollarIconSolidSharp, FileInvoiceDollarIconThin as FileInvoiceDollarIconThinSharp } from "../static/sharp/f.js";
import { FileInvoiceDollarIconLight as FileInvoiceDollarIconLightSharpDuotone, FileInvoiceDollarIconRegular as FileInvoiceDollarIconRegularSharpDuotone, FileInvoiceDollarIconSolid as FileInvoiceDollarIconSolidSharpDuotone, FileInvoiceDollarIconThin as FileInvoiceDollarIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileInvoiceDollarIconLightClassic,
    "regular": FileInvoiceDollarIconRegularClassic,
    "solid": FileInvoiceDollarIconSolidClassic,
    "thin": FileInvoiceDollarIconThinClassic,
  },
  "duotone": {
    "default": FileInvoiceDollarIconDefaultDuotone,
    "light": FileInvoiceDollarIconLightDuotone,
    "regular": FileInvoiceDollarIconRegularDuotone,
    "thin": FileInvoiceDollarIconThinDuotone,
  },
  "sharp": {
    "light": FileInvoiceDollarIconLightSharp,
    "regular": FileInvoiceDollarIconRegularSharp,
    "solid": FileInvoiceDollarIconSolidSharp,
    "thin": FileInvoiceDollarIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileInvoiceDollarIconLightSharpDuotone,
    "regular": FileInvoiceDollarIconRegularSharpDuotone,
    "solid": FileInvoiceDollarIconSolidSharpDuotone,
    "thin": FileInvoiceDollarIconThinSharpDuotone,
  },
};

export const FileInvoiceDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ReceiptIconLight as ReceiptIconLightClassic, ReceiptIconRegular as ReceiptIconRegularClassic, ReceiptIconSolid as ReceiptIconSolidClassic, ReceiptIconThin as ReceiptIconThinClassic } from "../static/classic/r.js";
import { ReceiptIconDefault as ReceiptIconDefaultDuotone, ReceiptIconLight as ReceiptIconLightDuotone, ReceiptIconRegular as ReceiptIconRegularDuotone, ReceiptIconThin as ReceiptIconThinDuotone } from "../static/duotone/r.js";
import { ReceiptIconLight as ReceiptIconLightSharp, ReceiptIconRegular as ReceiptIconRegularSharp, ReceiptIconSolid as ReceiptIconSolidSharp, ReceiptIconThin as ReceiptIconThinSharp } from "../static/sharp/r.js";
import { ReceiptIconLight as ReceiptIconLightSharpDuotone, ReceiptIconRegular as ReceiptIconRegularSharpDuotone, ReceiptIconSolid as ReceiptIconSolidSharpDuotone, ReceiptIconThin as ReceiptIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ReceiptIconLightClassic,
    "regular": ReceiptIconRegularClassic,
    "solid": ReceiptIconSolidClassic,
    "thin": ReceiptIconThinClassic,
  },
  "duotone": {
    "default": ReceiptIconDefaultDuotone,
    "light": ReceiptIconLightDuotone,
    "regular": ReceiptIconRegularDuotone,
    "thin": ReceiptIconThinDuotone,
  },
  "sharp": {
    "light": ReceiptIconLightSharp,
    "regular": ReceiptIconRegularSharp,
    "solid": ReceiptIconSolidSharp,
    "thin": ReceiptIconThinSharp,
  },
  "sharp-duotone": {
    "light": ReceiptIconLightSharpDuotone,
    "regular": ReceiptIconRegularSharpDuotone,
    "solid": ReceiptIconSolidSharpDuotone,
    "thin": ReceiptIconThinSharpDuotone,
  },
};

export const ReceiptIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

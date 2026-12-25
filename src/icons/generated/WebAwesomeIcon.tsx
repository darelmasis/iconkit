import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WebAwesomeIconDefault as WebAwesomeIconDefaultBrands } from "../static/brands/w.js";
import { WebAwesomeIconLight as WebAwesomeIconLightClassic, WebAwesomeIconRegular as WebAwesomeIconRegularClassic, WebAwesomeIconSolid as WebAwesomeIconSolidClassic, WebAwesomeIconThin as WebAwesomeIconThinClassic } from "../static/classic/w.js";
import { WebAwesomeIconDefault as WebAwesomeIconDefaultDuotone, WebAwesomeIconLight as WebAwesomeIconLightDuotone, WebAwesomeIconRegular as WebAwesomeIconRegularDuotone, WebAwesomeIconThin as WebAwesomeIconThinDuotone } from "../static/duotone/w.js";
import { WebAwesomeIconLight as WebAwesomeIconLightSharp, WebAwesomeIconRegular as WebAwesomeIconRegularSharp, WebAwesomeIconSolid as WebAwesomeIconSolidSharp, WebAwesomeIconThin as WebAwesomeIconThinSharp } from "../static/sharp/w.js";
import { WebAwesomeIconLight as WebAwesomeIconLightSharpDuotone, WebAwesomeIconRegular as WebAwesomeIconRegularSharpDuotone, WebAwesomeIconSolid as WebAwesomeIconSolidSharpDuotone, WebAwesomeIconThin as WebAwesomeIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "brands": {
    "default": WebAwesomeIconDefaultBrands,
  },
  "classic": {
    "light": WebAwesomeIconLightClassic,
    "regular": WebAwesomeIconRegularClassic,
    "solid": WebAwesomeIconSolidClassic,
    "thin": WebAwesomeIconThinClassic,
  },
  "duotone": {
    "default": WebAwesomeIconDefaultDuotone,
    "light": WebAwesomeIconLightDuotone,
    "regular": WebAwesomeIconRegularDuotone,
    "thin": WebAwesomeIconThinDuotone,
  },
  "sharp": {
    "light": WebAwesomeIconLightSharp,
    "regular": WebAwesomeIconRegularSharp,
    "solid": WebAwesomeIconSolidSharp,
    "thin": WebAwesomeIconThinSharp,
  },
  "sharp-duotone": {
    "light": WebAwesomeIconLightSharpDuotone,
    "regular": WebAwesomeIconRegularSharpDuotone,
    "solid": WebAwesomeIconSolidSharpDuotone,
    "thin": WebAwesomeIconThinSharpDuotone,
  },
};

export const WebAwesomeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

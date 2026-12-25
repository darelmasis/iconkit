import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AsteriskIconLight as AsteriskIconLightClassic, AsteriskIconRegular as AsteriskIconRegularClassic, AsteriskIconSolid as AsteriskIconSolidClassic, AsteriskIconThin as AsteriskIconThinClassic } from "../static/classic/a.js";
import { AsteriskIconLight as AsteriskIconLightDuotone, AsteriskIconRegular as AsteriskIconRegularDuotone, AsteriskIconThin as AsteriskIconThinDuotone } from "../static/duotone/a.js";
import { AsteriskIconLight as AsteriskIconLightSharp, AsteriskIconRegular as AsteriskIconRegularSharp, AsteriskIconSolid as AsteriskIconSolidSharp, AsteriskIconThin as AsteriskIconThinSharp } from "../static/sharp/a.js";
import { AsteriskIconLight as AsteriskIconLightSharpDuotone, AsteriskIconRegular as AsteriskIconRegularSharpDuotone, AsteriskIconThin as AsteriskIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AsteriskIconLightClassic,
    "regular": AsteriskIconRegularClassic,
    "solid": AsteriskIconSolidClassic,
    "thin": AsteriskIconThinClassic,
  },
  "duotone": {
    "light": AsteriskIconLightDuotone,
    "regular": AsteriskIconRegularDuotone,
    "thin": AsteriskIconThinDuotone,
  },
  "sharp": {
    "light": AsteriskIconLightSharp,
    "regular": AsteriskIconRegularSharp,
    "solid": AsteriskIconSolidSharp,
    "thin": AsteriskIconThinSharp,
  },
  "sharp-duotone": {
    "light": AsteriskIconLightSharpDuotone,
    "regular": AsteriskIconRegularSharpDuotone,
    "thin": AsteriskIconThinSharpDuotone,
  },
};

export const AsteriskIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

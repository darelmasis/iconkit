import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AIconLight as AIconLightClassic, AIconRegular as AIconRegularClassic, AIconSolid as AIconSolidClassic, AIconThin as AIconThinClassic } from "../static/classic/a.js";
import { AIconLight as AIconLightDuotone, AIconRegular as AIconRegularDuotone, AIconThin as AIconThinDuotone } from "../static/duotone/a.js";
import { AIconLight as AIconLightSharp, AIconRegular as AIconRegularSharp, AIconSolid as AIconSolidSharp, AIconThin as AIconThinSharp } from "../static/sharp/a.js";
import { AIconLight as AIconLightSharpDuotone, AIconRegular as AIconRegularSharpDuotone, AIconThin as AIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AIconLightClassic,
    "regular": AIconRegularClassic,
    "solid": AIconSolidClassic,
    "thin": AIconThinClassic,
  },
  "duotone": {
    "light": AIconLightDuotone,
    "regular": AIconRegularDuotone,
    "thin": AIconThinDuotone,
  },
  "sharp": {
    "light": AIconLightSharp,
    "regular": AIconRegularSharp,
    "solid": AIconSolidSharp,
    "thin": AIconThinSharp,
  },
  "sharp-duotone": {
    "light": AIconLightSharpDuotone,
    "regular": AIconRegularSharpDuotone,
    "thin": AIconThinSharpDuotone,
  },
};

export const AIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

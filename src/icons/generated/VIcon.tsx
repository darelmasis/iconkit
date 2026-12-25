import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VIconLight as VIconLightClassic, VIconRegular as VIconRegularClassic, VIconSolid as VIconSolidClassic, VIconThin as VIconThinClassic } from "../static/classic/v.js";
import { VIconLight as VIconLightDuotone, VIconRegular as VIconRegularDuotone, VIconThin as VIconThinDuotone } from "../static/duotone/v.js";
import { VIconLight as VIconLightSharp, VIconRegular as VIconRegularSharp, VIconSolid as VIconSolidSharp, VIconThin as VIconThinSharp } from "../static/sharp/v.js";
import { VIconLight as VIconLightSharpDuotone, VIconRegular as VIconRegularSharpDuotone, VIconThin as VIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VIconLightClassic,
    "regular": VIconRegularClassic,
    "solid": VIconSolidClassic,
    "thin": VIconThinClassic,
  },
  "duotone": {
    "light": VIconLightDuotone,
    "regular": VIconRegularDuotone,
    "thin": VIconThinDuotone,
  },
  "sharp": {
    "light": VIconLightSharp,
    "regular": VIconRegularSharp,
    "solid": VIconSolidSharp,
    "thin": VIconThinSharp,
  },
  "sharp-duotone": {
    "light": VIconLightSharpDuotone,
    "regular": VIconRegularSharpDuotone,
    "thin": VIconThinSharpDuotone,
  },
};

export const VIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

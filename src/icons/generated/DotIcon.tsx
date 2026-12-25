import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DotIconLight as DotIconLightClassic, DotIconRegular as DotIconRegularClassic, DotIconSolid as DotIconSolidClassic, DotIconThin as DotIconThinClassic } from "../static/classic/d.js";
import { DotIconLight as DotIconLightDuotone, DotIconRegular as DotIconRegularDuotone, DotIconThin as DotIconThinDuotone } from "../static/duotone/d.js";
import { DotIconLight as DotIconLightSharp, DotIconRegular as DotIconRegularSharp, DotIconSolid as DotIconSolidSharp, DotIconThin as DotIconThinSharp } from "../static/sharp/d.js";
import { DotIconLight as DotIconLightSharpDuotone, DotIconRegular as DotIconRegularSharpDuotone, DotIconThin as DotIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DotIconLightClassic,
    "regular": DotIconRegularClassic,
    "solid": DotIconSolidClassic,
    "thin": DotIconThinClassic,
  },
  "duotone": {
    "light": DotIconLightDuotone,
    "regular": DotIconRegularDuotone,
    "thin": DotIconThinDuotone,
  },
  "sharp": {
    "light": DotIconLightSharp,
    "regular": DotIconRegularSharp,
    "solid": DotIconSolidSharp,
    "thin": DotIconThinSharp,
  },
  "sharp-duotone": {
    "light": DotIconLightSharpDuotone,
    "regular": DotIconRegularSharpDuotone,
    "thin": DotIconThinSharpDuotone,
  },
};

export const DotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

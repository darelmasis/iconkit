import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoxArrowDownIconLight as BoxArrowDownIconLightClassic, BoxArrowDownIconRegular as BoxArrowDownIconRegularClassic, BoxArrowDownIconSolid as BoxArrowDownIconSolidClassic, BoxArrowDownIconThin as BoxArrowDownIconThinClassic } from "../static/classic/b.js";
import { BoxArrowDownIconDefault as BoxArrowDownIconDefaultDuotone, BoxArrowDownIconLight as BoxArrowDownIconLightDuotone, BoxArrowDownIconRegular as BoxArrowDownIconRegularDuotone, BoxArrowDownIconThin as BoxArrowDownIconThinDuotone } from "../static/duotone/b.js";
import { BoxArrowDownIconLight as BoxArrowDownIconLightSharp, BoxArrowDownIconRegular as BoxArrowDownIconRegularSharp, BoxArrowDownIconSolid as BoxArrowDownIconSolidSharp, BoxArrowDownIconThin as BoxArrowDownIconThinSharp } from "../static/sharp/b.js";
import { BoxArrowDownIconLight as BoxArrowDownIconLightSharpDuotone, BoxArrowDownIconRegular as BoxArrowDownIconRegularSharpDuotone, BoxArrowDownIconSolid as BoxArrowDownIconSolidSharpDuotone, BoxArrowDownIconThin as BoxArrowDownIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BoxArrowDownIconLightClassic,
    "regular": BoxArrowDownIconRegularClassic,
    "solid": BoxArrowDownIconSolidClassic,
    "thin": BoxArrowDownIconThinClassic,
  },
  "duotone": {
    "default": BoxArrowDownIconDefaultDuotone,
    "light": BoxArrowDownIconLightDuotone,
    "regular": BoxArrowDownIconRegularDuotone,
    "thin": BoxArrowDownIconThinDuotone,
  },
  "sharp": {
    "light": BoxArrowDownIconLightSharp,
    "regular": BoxArrowDownIconRegularSharp,
    "solid": BoxArrowDownIconSolidSharp,
    "thin": BoxArrowDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoxArrowDownIconLightSharpDuotone,
    "regular": BoxArrowDownIconRegularSharpDuotone,
    "solid": BoxArrowDownIconSolidSharpDuotone,
    "thin": BoxArrowDownIconThinSharpDuotone,
  },
};

export const BoxArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

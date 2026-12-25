import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoxArrowUpIconLight as BoxArrowUpIconLightClassic, BoxArrowUpIconRegular as BoxArrowUpIconRegularClassic, BoxArrowUpIconSolid as BoxArrowUpIconSolidClassic, BoxArrowUpIconThin as BoxArrowUpIconThinClassic } from "../static/classic/b.js";
import { BoxArrowUpIconDefault as BoxArrowUpIconDefaultDuotone, BoxArrowUpIconLight as BoxArrowUpIconLightDuotone, BoxArrowUpIconRegular as BoxArrowUpIconRegularDuotone, BoxArrowUpIconThin as BoxArrowUpIconThinDuotone } from "../static/duotone/b.js";
import { BoxArrowUpIconLight as BoxArrowUpIconLightSharp, BoxArrowUpIconRegular as BoxArrowUpIconRegularSharp, BoxArrowUpIconSolid as BoxArrowUpIconSolidSharp, BoxArrowUpIconThin as BoxArrowUpIconThinSharp } from "../static/sharp/b.js";
import { BoxArrowUpIconLight as BoxArrowUpIconLightSharpDuotone, BoxArrowUpIconRegular as BoxArrowUpIconRegularSharpDuotone, BoxArrowUpIconSolid as BoxArrowUpIconSolidSharpDuotone, BoxArrowUpIconThin as BoxArrowUpIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BoxArrowUpIconLightClassic,
    "regular": BoxArrowUpIconRegularClassic,
    "solid": BoxArrowUpIconSolidClassic,
    "thin": BoxArrowUpIconThinClassic,
  },
  "duotone": {
    "default": BoxArrowUpIconDefaultDuotone,
    "light": BoxArrowUpIconLightDuotone,
    "regular": BoxArrowUpIconRegularDuotone,
    "thin": BoxArrowUpIconThinDuotone,
  },
  "sharp": {
    "light": BoxArrowUpIconLightSharp,
    "regular": BoxArrowUpIconRegularSharp,
    "solid": BoxArrowUpIconSolidSharp,
    "thin": BoxArrowUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoxArrowUpIconLightSharpDuotone,
    "regular": BoxArrowUpIconRegularSharpDuotone,
    "solid": BoxArrowUpIconSolidSharpDuotone,
    "thin": BoxArrowUpIconThinSharpDuotone,
  },
};

export const BoxArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

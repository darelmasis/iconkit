import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleUpRightIconLight as CircleUpRightIconLightClassic, CircleUpRightIconRegular as CircleUpRightIconRegularClassic, CircleUpRightIconSolid as CircleUpRightIconSolidClassic, CircleUpRightIconThin as CircleUpRightIconThinClassic } from "../static/classic/c.js";
import { CircleUpRightIconDefault as CircleUpRightIconDefaultDuotone, CircleUpRightIconLight as CircleUpRightIconLightDuotone, CircleUpRightIconRegular as CircleUpRightIconRegularDuotone, CircleUpRightIconThin as CircleUpRightIconThinDuotone } from "../static/duotone/c.js";
import { CircleUpRightIconLight as CircleUpRightIconLightSharp, CircleUpRightIconRegular as CircleUpRightIconRegularSharp, CircleUpRightIconSolid as CircleUpRightIconSolidSharp, CircleUpRightIconThin as CircleUpRightIconThinSharp } from "../static/sharp/c.js";
import { CircleUpRightIconLight as CircleUpRightIconLightSharpDuotone, CircleUpRightIconRegular as CircleUpRightIconRegularSharpDuotone, CircleUpRightIconSolid as CircleUpRightIconSolidSharpDuotone, CircleUpRightIconThin as CircleUpRightIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleUpRightIconLightClassic,
    "regular": CircleUpRightIconRegularClassic,
    "solid": CircleUpRightIconSolidClassic,
    "thin": CircleUpRightIconThinClassic,
  },
  "duotone": {
    "default": CircleUpRightIconDefaultDuotone,
    "light": CircleUpRightIconLightDuotone,
    "regular": CircleUpRightIconRegularDuotone,
    "thin": CircleUpRightIconThinDuotone,
  },
  "sharp": {
    "light": CircleUpRightIconLightSharp,
    "regular": CircleUpRightIconRegularSharp,
    "solid": CircleUpRightIconSolidSharp,
    "thin": CircleUpRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleUpRightIconLightSharpDuotone,
    "regular": CircleUpRightIconRegularSharpDuotone,
    "solid": CircleUpRightIconSolidSharpDuotone,
    "thin": CircleUpRightIconThinSharpDuotone,
  },
};

export const CircleUpRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

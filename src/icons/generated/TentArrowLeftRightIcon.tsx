import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TentArrowLeftRightIconLight as TentArrowLeftRightIconLightClassic, TentArrowLeftRightIconRegular as TentArrowLeftRightIconRegularClassic, TentArrowLeftRightIconSolid as TentArrowLeftRightIconSolidClassic, TentArrowLeftRightIconThin as TentArrowLeftRightIconThinClassic } from "../static/classic/t.js";
import { TentArrowLeftRightIconDefault as TentArrowLeftRightIconDefaultDuotone, TentArrowLeftRightIconLight as TentArrowLeftRightIconLightDuotone, TentArrowLeftRightIconRegular as TentArrowLeftRightIconRegularDuotone, TentArrowLeftRightIconThin as TentArrowLeftRightIconThinDuotone } from "../static/duotone/t.js";
import { TentArrowLeftRightIconLight as TentArrowLeftRightIconLightSharp, TentArrowLeftRightIconRegular as TentArrowLeftRightIconRegularSharp, TentArrowLeftRightIconSolid as TentArrowLeftRightIconSolidSharp, TentArrowLeftRightIconThin as TentArrowLeftRightIconThinSharp } from "../static/sharp/t.js";
import { TentArrowLeftRightIconLight as TentArrowLeftRightIconLightSharpDuotone, TentArrowLeftRightIconRegular as TentArrowLeftRightIconRegularSharpDuotone, TentArrowLeftRightIconSolid as TentArrowLeftRightIconSolidSharpDuotone, TentArrowLeftRightIconThin as TentArrowLeftRightIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TentArrowLeftRightIconLightClassic,
    "regular": TentArrowLeftRightIconRegularClassic,
    "solid": TentArrowLeftRightIconSolidClassic,
    "thin": TentArrowLeftRightIconThinClassic,
  },
  "duotone": {
    "default": TentArrowLeftRightIconDefaultDuotone,
    "light": TentArrowLeftRightIconLightDuotone,
    "regular": TentArrowLeftRightIconRegularDuotone,
    "thin": TentArrowLeftRightIconThinDuotone,
  },
  "sharp": {
    "light": TentArrowLeftRightIconLightSharp,
    "regular": TentArrowLeftRightIconRegularSharp,
    "solid": TentArrowLeftRightIconSolidSharp,
    "thin": TentArrowLeftRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": TentArrowLeftRightIconLightSharpDuotone,
    "regular": TentArrowLeftRightIconRegularSharpDuotone,
    "solid": TentArrowLeftRightIconSolidSharpDuotone,
    "thin": TentArrowLeftRightIconThinSharpDuotone,
  },
};

export const TentArrowLeftRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

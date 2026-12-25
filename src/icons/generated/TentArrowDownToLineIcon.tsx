import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TentArrowDownToLineIconLight as TentArrowDownToLineIconLightClassic, TentArrowDownToLineIconRegular as TentArrowDownToLineIconRegularClassic, TentArrowDownToLineIconSolid as TentArrowDownToLineIconSolidClassic, TentArrowDownToLineIconThin as TentArrowDownToLineIconThinClassic } from "../static/classic/t.js";
import { TentArrowDownToLineIconDefault as TentArrowDownToLineIconDefaultDuotone, TentArrowDownToLineIconLight as TentArrowDownToLineIconLightDuotone, TentArrowDownToLineIconRegular as TentArrowDownToLineIconRegularDuotone, TentArrowDownToLineIconThin as TentArrowDownToLineIconThinDuotone } from "../static/duotone/t.js";
import { TentArrowDownToLineIconLight as TentArrowDownToLineIconLightSharp, TentArrowDownToLineIconRegular as TentArrowDownToLineIconRegularSharp, TentArrowDownToLineIconSolid as TentArrowDownToLineIconSolidSharp, TentArrowDownToLineIconThin as TentArrowDownToLineIconThinSharp } from "../static/sharp/t.js";
import { TentArrowDownToLineIconLight as TentArrowDownToLineIconLightSharpDuotone, TentArrowDownToLineIconRegular as TentArrowDownToLineIconRegularSharpDuotone, TentArrowDownToLineIconSolid as TentArrowDownToLineIconSolidSharpDuotone, TentArrowDownToLineIconThin as TentArrowDownToLineIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TentArrowDownToLineIconLightClassic,
    "regular": TentArrowDownToLineIconRegularClassic,
    "solid": TentArrowDownToLineIconSolidClassic,
    "thin": TentArrowDownToLineIconThinClassic,
  },
  "duotone": {
    "default": TentArrowDownToLineIconDefaultDuotone,
    "light": TentArrowDownToLineIconLightDuotone,
    "regular": TentArrowDownToLineIconRegularDuotone,
    "thin": TentArrowDownToLineIconThinDuotone,
  },
  "sharp": {
    "light": TentArrowDownToLineIconLightSharp,
    "regular": TentArrowDownToLineIconRegularSharp,
    "solid": TentArrowDownToLineIconSolidSharp,
    "thin": TentArrowDownToLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": TentArrowDownToLineIconLightSharpDuotone,
    "regular": TentArrowDownToLineIconRegularSharpDuotone,
    "solid": TentArrowDownToLineIconSolidSharpDuotone,
    "thin": TentArrowDownToLineIconThinSharpDuotone,
  },
};

export const TentArrowDownToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

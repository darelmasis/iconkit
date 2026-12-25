import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LongArrowAltRightIconLight as LongArrowAltRightIconLightClassic, LongArrowAltRightIconRegular as LongArrowAltRightIconRegularClassic, LongArrowAltRightIconSolid as LongArrowAltRightIconSolidClassic, LongArrowAltRightIconThin as LongArrowAltRightIconThinClassic } from "../static/classic/l.js";
import { LongArrowAltRightIconDefault as LongArrowAltRightIconDefaultDuotone, LongArrowAltRightIconLight as LongArrowAltRightIconLightDuotone, LongArrowAltRightIconRegular as LongArrowAltRightIconRegularDuotone, LongArrowAltRightIconThin as LongArrowAltRightIconThinDuotone } from "../static/duotone/l.js";
import { LongArrowAltRightIconLight as LongArrowAltRightIconLightSharp, LongArrowAltRightIconRegular as LongArrowAltRightIconRegularSharp, LongArrowAltRightIconSolid as LongArrowAltRightIconSolidSharp, LongArrowAltRightIconThin as LongArrowAltRightIconThinSharp } from "../static/sharp/l.js";
import { LongArrowAltRightIconLight as LongArrowAltRightIconLightSharpDuotone, LongArrowAltRightIconRegular as LongArrowAltRightIconRegularSharpDuotone, LongArrowAltRightIconSolid as LongArrowAltRightIconSolidSharpDuotone, LongArrowAltRightIconThin as LongArrowAltRightIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LongArrowAltRightIconLightClassic,
    "regular": LongArrowAltRightIconRegularClassic,
    "solid": LongArrowAltRightIconSolidClassic,
    "thin": LongArrowAltRightIconThinClassic,
  },
  "duotone": {
    "default": LongArrowAltRightIconDefaultDuotone,
    "light": LongArrowAltRightIconLightDuotone,
    "regular": LongArrowAltRightIconRegularDuotone,
    "thin": LongArrowAltRightIconThinDuotone,
  },
  "sharp": {
    "light": LongArrowAltRightIconLightSharp,
    "regular": LongArrowAltRightIconRegularSharp,
    "solid": LongArrowAltRightIconSolidSharp,
    "thin": LongArrowAltRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": LongArrowAltRightIconLightSharpDuotone,
    "regular": LongArrowAltRightIconRegularSharpDuotone,
    "solid": LongArrowAltRightIconSolidSharpDuotone,
    "thin": LongArrowAltRightIconThinSharpDuotone,
  },
};

export const LongArrowAltRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

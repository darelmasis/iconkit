import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LongArrowAltUpIconLight as LongArrowAltUpIconLightClassic, LongArrowAltUpIconRegular as LongArrowAltUpIconRegularClassic, LongArrowAltUpIconSolid as LongArrowAltUpIconSolidClassic, LongArrowAltUpIconThin as LongArrowAltUpIconThinClassic } from "../static/classic/l.js";
import { LongArrowAltUpIconDefault as LongArrowAltUpIconDefaultDuotone, LongArrowAltUpIconLight as LongArrowAltUpIconLightDuotone, LongArrowAltUpIconRegular as LongArrowAltUpIconRegularDuotone, LongArrowAltUpIconThin as LongArrowAltUpIconThinDuotone } from "../static/duotone/l.js";
import { LongArrowAltUpIconLight as LongArrowAltUpIconLightSharp, LongArrowAltUpIconRegular as LongArrowAltUpIconRegularSharp, LongArrowAltUpIconSolid as LongArrowAltUpIconSolidSharp, LongArrowAltUpIconThin as LongArrowAltUpIconThinSharp } from "../static/sharp/l.js";
import { LongArrowAltUpIconLight as LongArrowAltUpIconLightSharpDuotone, LongArrowAltUpIconRegular as LongArrowAltUpIconRegularSharpDuotone, LongArrowAltUpIconSolid as LongArrowAltUpIconSolidSharpDuotone, LongArrowAltUpIconThin as LongArrowAltUpIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LongArrowAltUpIconLightClassic,
    "regular": LongArrowAltUpIconRegularClassic,
    "solid": LongArrowAltUpIconSolidClassic,
    "thin": LongArrowAltUpIconThinClassic,
  },
  "duotone": {
    "default": LongArrowAltUpIconDefaultDuotone,
    "light": LongArrowAltUpIconLightDuotone,
    "regular": LongArrowAltUpIconRegularDuotone,
    "thin": LongArrowAltUpIconThinDuotone,
  },
  "sharp": {
    "light": LongArrowAltUpIconLightSharp,
    "regular": LongArrowAltUpIconRegularSharp,
    "solid": LongArrowAltUpIconSolidSharp,
    "thin": LongArrowAltUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": LongArrowAltUpIconLightSharpDuotone,
    "regular": LongArrowAltUpIconRegularSharpDuotone,
    "solid": LongArrowAltUpIconSolidSharpDuotone,
    "thin": LongArrowAltUpIconThinSharpDuotone,
  },
};

export const LongArrowAltUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

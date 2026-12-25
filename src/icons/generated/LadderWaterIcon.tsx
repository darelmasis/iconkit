import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LadderWaterIconLight as LadderWaterIconLightClassic, LadderWaterIconRegular as LadderWaterIconRegularClassic, LadderWaterIconSolid as LadderWaterIconSolidClassic, LadderWaterIconThin as LadderWaterIconThinClassic } from "../static/classic/l.js";
import { LadderWaterIconDefault as LadderWaterIconDefaultDuotone, LadderWaterIconLight as LadderWaterIconLightDuotone, LadderWaterIconRegular as LadderWaterIconRegularDuotone, LadderWaterIconThin as LadderWaterIconThinDuotone } from "../static/duotone/l.js";
import { LadderWaterIconLight as LadderWaterIconLightSharp, LadderWaterIconRegular as LadderWaterIconRegularSharp, LadderWaterIconSolid as LadderWaterIconSolidSharp, LadderWaterIconThin as LadderWaterIconThinSharp } from "../static/sharp/l.js";
import { LadderWaterIconLight as LadderWaterIconLightSharpDuotone, LadderWaterIconRegular as LadderWaterIconRegularSharpDuotone, LadderWaterIconSolid as LadderWaterIconSolidSharpDuotone, LadderWaterIconThin as LadderWaterIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LadderWaterIconLightClassic,
    "regular": LadderWaterIconRegularClassic,
    "solid": LadderWaterIconSolidClassic,
    "thin": LadderWaterIconThinClassic,
  },
  "duotone": {
    "default": LadderWaterIconDefaultDuotone,
    "light": LadderWaterIconLightDuotone,
    "regular": LadderWaterIconRegularDuotone,
    "thin": LadderWaterIconThinDuotone,
  },
  "sharp": {
    "light": LadderWaterIconLightSharp,
    "regular": LadderWaterIconRegularSharp,
    "solid": LadderWaterIconSolidSharp,
    "thin": LadderWaterIconThinSharp,
  },
  "sharp-duotone": {
    "light": LadderWaterIconLightSharpDuotone,
    "regular": LadderWaterIconRegularSharpDuotone,
    "solid": LadderWaterIconSolidSharpDuotone,
    "thin": LadderWaterIconThinSharpDuotone,
  },
};

export const LadderWaterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

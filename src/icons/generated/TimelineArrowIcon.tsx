import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TimelineArrowIconLight as TimelineArrowIconLightClassic, TimelineArrowIconRegular as TimelineArrowIconRegularClassic, TimelineArrowIconSolid as TimelineArrowIconSolidClassic, TimelineArrowIconThin as TimelineArrowIconThinClassic } from "../static/classic/t.js";
import { TimelineArrowIconDefault as TimelineArrowIconDefaultDuotone, TimelineArrowIconLight as TimelineArrowIconLightDuotone, TimelineArrowIconRegular as TimelineArrowIconRegularDuotone, TimelineArrowIconThin as TimelineArrowIconThinDuotone } from "../static/duotone/t.js";
import { TimelineArrowIconLight as TimelineArrowIconLightSharp, TimelineArrowIconRegular as TimelineArrowIconRegularSharp, TimelineArrowIconSolid as TimelineArrowIconSolidSharp, TimelineArrowIconThin as TimelineArrowIconThinSharp } from "../static/sharp/t.js";
import { TimelineArrowIconLight as TimelineArrowIconLightSharpDuotone, TimelineArrowIconRegular as TimelineArrowIconRegularSharpDuotone, TimelineArrowIconSolid as TimelineArrowIconSolidSharpDuotone, TimelineArrowIconThin as TimelineArrowIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TimelineArrowIconLightClassic,
    "regular": TimelineArrowIconRegularClassic,
    "solid": TimelineArrowIconSolidClassic,
    "thin": TimelineArrowIconThinClassic,
  },
  "duotone": {
    "default": TimelineArrowIconDefaultDuotone,
    "light": TimelineArrowIconLightDuotone,
    "regular": TimelineArrowIconRegularDuotone,
    "thin": TimelineArrowIconThinDuotone,
  },
  "sharp": {
    "light": TimelineArrowIconLightSharp,
    "regular": TimelineArrowIconRegularSharp,
    "solid": TimelineArrowIconSolidSharp,
    "thin": TimelineArrowIconThinSharp,
  },
  "sharp-duotone": {
    "light": TimelineArrowIconLightSharpDuotone,
    "regular": TimelineArrowIconRegularSharpDuotone,
    "solid": TimelineArrowIconSolidSharpDuotone,
    "thin": TimelineArrowIconThinSharpDuotone,
  },
};

export const TimelineArrowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TimelineIconLight as TimelineIconLightClassic, TimelineIconRegular as TimelineIconRegularClassic, TimelineIconSolid as TimelineIconSolidClassic, TimelineIconThin as TimelineIconThinClassic } from "../static/classic/t.js";
import { TimelineIconDefault as TimelineIconDefaultDuotone, TimelineIconLight as TimelineIconLightDuotone, TimelineIconRegular as TimelineIconRegularDuotone, TimelineIconThin as TimelineIconThinDuotone } from "../static/duotone/t.js";
import { TimelineIconLight as TimelineIconLightSharp, TimelineIconRegular as TimelineIconRegularSharp, TimelineIconSolid as TimelineIconSolidSharp, TimelineIconThin as TimelineIconThinSharp } from "../static/sharp/t.js";
import { TimelineIconLight as TimelineIconLightSharpDuotone, TimelineIconRegular as TimelineIconRegularSharpDuotone, TimelineIconSolid as TimelineIconSolidSharpDuotone, TimelineIconThin as TimelineIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TimelineIconLightClassic,
    "regular": TimelineIconRegularClassic,
    "solid": TimelineIconSolidClassic,
    "thin": TimelineIconThinClassic,
  },
  "duotone": {
    "default": TimelineIconDefaultDuotone,
    "light": TimelineIconLightDuotone,
    "regular": TimelineIconRegularDuotone,
    "thin": TimelineIconThinDuotone,
  },
  "sharp": {
    "light": TimelineIconLightSharp,
    "regular": TimelineIconRegularSharp,
    "solid": TimelineIconSolidSharp,
    "thin": TimelineIconThinSharp,
  },
  "sharp-duotone": {
    "light": TimelineIconLightSharpDuotone,
    "regular": TimelineIconRegularSharpDuotone,
    "solid": TimelineIconSolidSharpDuotone,
    "thin": TimelineIconThinSharpDuotone,
  },
};

export const TimelineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrainTrackIconLight as TrainTrackIconLightClassic, TrainTrackIconRegular as TrainTrackIconRegularClassic, TrainTrackIconSolid as TrainTrackIconSolidClassic, TrainTrackIconThin as TrainTrackIconThinClassic } from "../static/classic/t.js";
import { TrainTrackIconDefault as TrainTrackIconDefaultDuotone, TrainTrackIconLight as TrainTrackIconLightDuotone, TrainTrackIconRegular as TrainTrackIconRegularDuotone, TrainTrackIconThin as TrainTrackIconThinDuotone } from "../static/duotone/t.js";
import { TrainTrackIconLight as TrainTrackIconLightSharp, TrainTrackIconRegular as TrainTrackIconRegularSharp, TrainTrackIconSolid as TrainTrackIconSolidSharp, TrainTrackIconThin as TrainTrackIconThinSharp } from "../static/sharp/t.js";
import { TrainTrackIconLight as TrainTrackIconLightSharpDuotone, TrainTrackIconRegular as TrainTrackIconRegularSharpDuotone, TrainTrackIconSolid as TrainTrackIconSolidSharpDuotone, TrainTrackIconThin as TrainTrackIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrainTrackIconLightClassic,
    "regular": TrainTrackIconRegularClassic,
    "solid": TrainTrackIconSolidClassic,
    "thin": TrainTrackIconThinClassic,
  },
  "duotone": {
    "default": TrainTrackIconDefaultDuotone,
    "light": TrainTrackIconLightDuotone,
    "regular": TrainTrackIconRegularDuotone,
    "thin": TrainTrackIconThinDuotone,
  },
  "sharp": {
    "light": TrainTrackIconLightSharp,
    "regular": TrainTrackIconRegularSharp,
    "solid": TrainTrackIconSolidSharp,
    "thin": TrainTrackIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrainTrackIconLightSharpDuotone,
    "regular": TrainTrackIconRegularSharpDuotone,
    "solid": TrainTrackIconSolidSharpDuotone,
    "thin": TrainTrackIconThinSharpDuotone,
  },
};

export const TrainTrackIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrainStopIconLight as TrainStopIconLightClassic, TrainStopIconRegular as TrainStopIconRegularClassic, TrainStopIconSolid as TrainStopIconSolidClassic, TrainStopIconThin as TrainStopIconThinClassic } from "../static/classic/t.js";
import { TrainStopIconDefault as TrainStopIconDefaultDuotone, TrainStopIconLight as TrainStopIconLightDuotone, TrainStopIconRegular as TrainStopIconRegularDuotone, TrainStopIconThin as TrainStopIconThinDuotone } from "../static/duotone/t.js";
import { TrainStopIconLight as TrainStopIconLightSharp, TrainStopIconRegular as TrainStopIconRegularSharp, TrainStopIconSolid as TrainStopIconSolidSharp, TrainStopIconThin as TrainStopIconThinSharp } from "../static/sharp/t.js";
import { TrainStopIconLight as TrainStopIconLightSharpDuotone, TrainStopIconRegular as TrainStopIconRegularSharpDuotone, TrainStopIconSolid as TrainStopIconSolidSharpDuotone, TrainStopIconThin as TrainStopIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrainStopIconLightClassic,
    "regular": TrainStopIconRegularClassic,
    "solid": TrainStopIconSolidClassic,
    "thin": TrainStopIconThinClassic,
  },
  "duotone": {
    "default": TrainStopIconDefaultDuotone,
    "light": TrainStopIconLightDuotone,
    "regular": TrainStopIconRegularDuotone,
    "thin": TrainStopIconThinDuotone,
  },
  "sharp": {
    "light": TrainStopIconLightSharp,
    "regular": TrainStopIconRegularSharp,
    "solid": TrainStopIconSolidSharp,
    "thin": TrainStopIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrainStopIconLightSharpDuotone,
    "regular": TrainStopIconRegularSharpDuotone,
    "solid": TrainStopIconSolidSharpDuotone,
    "thin": TrainStopIconThinSharpDuotone,
  },
};

export const TrainStopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

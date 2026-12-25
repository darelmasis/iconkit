import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrainTramIconLight as TrainTramIconLightClassic, TrainTramIconRegular as TrainTramIconRegularClassic, TrainTramIconSolid as TrainTramIconSolidClassic, TrainTramIconThin as TrainTramIconThinClassic } from "../static/classic/t.js";
import { TrainTramIconDefault as TrainTramIconDefaultDuotone, TrainTramIconLight as TrainTramIconLightDuotone, TrainTramIconRegular as TrainTramIconRegularDuotone, TrainTramIconThin as TrainTramIconThinDuotone } from "../static/duotone/t.js";
import { TrainTramIconLight as TrainTramIconLightSharp, TrainTramIconRegular as TrainTramIconRegularSharp, TrainTramIconSolid as TrainTramIconSolidSharp, TrainTramIconThin as TrainTramIconThinSharp } from "../static/sharp/t.js";
import { TrainTramIconLight as TrainTramIconLightSharpDuotone, TrainTramIconRegular as TrainTramIconRegularSharpDuotone, TrainTramIconSolid as TrainTramIconSolidSharpDuotone, TrainTramIconThin as TrainTramIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrainTramIconLightClassic,
    "regular": TrainTramIconRegularClassic,
    "solid": TrainTramIconSolidClassic,
    "thin": TrainTramIconThinClassic,
  },
  "duotone": {
    "default": TrainTramIconDefaultDuotone,
    "light": TrainTramIconLightDuotone,
    "regular": TrainTramIconRegularDuotone,
    "thin": TrainTramIconThinDuotone,
  },
  "sharp": {
    "light": TrainTramIconLightSharp,
    "regular": TrainTramIconRegularSharp,
    "solid": TrainTramIconSolidSharp,
    "thin": TrainTramIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrainTramIconLightSharpDuotone,
    "regular": TrainTramIconRegularSharpDuotone,
    "solid": TrainTramIconSolidSharpDuotone,
    "thin": TrainTramIconThinSharpDuotone,
  },
};

export const TrainTramIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

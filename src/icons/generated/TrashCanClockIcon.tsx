import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrashCanClockIconLight as TrashCanClockIconLightClassic, TrashCanClockIconRegular as TrashCanClockIconRegularClassic, TrashCanClockIconSolid as TrashCanClockIconSolidClassic, TrashCanClockIconThin as TrashCanClockIconThinClassic } from "../static/classic/t.js";
import { TrashCanClockIconDefault as TrashCanClockIconDefaultDuotone, TrashCanClockIconLight as TrashCanClockIconLightDuotone, TrashCanClockIconRegular as TrashCanClockIconRegularDuotone, TrashCanClockIconThin as TrashCanClockIconThinDuotone } from "../static/duotone/t.js";
import { TrashCanClockIconLight as TrashCanClockIconLightSharp, TrashCanClockIconRegular as TrashCanClockIconRegularSharp, TrashCanClockIconSolid as TrashCanClockIconSolidSharp, TrashCanClockIconThin as TrashCanClockIconThinSharp } from "../static/sharp/t.js";
import { TrashCanClockIconLight as TrashCanClockIconLightSharpDuotone, TrashCanClockIconRegular as TrashCanClockIconRegularSharpDuotone, TrashCanClockIconSolid as TrashCanClockIconSolidSharpDuotone, TrashCanClockIconThin as TrashCanClockIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrashCanClockIconLightClassic,
    "regular": TrashCanClockIconRegularClassic,
    "solid": TrashCanClockIconSolidClassic,
    "thin": TrashCanClockIconThinClassic,
  },
  "duotone": {
    "default": TrashCanClockIconDefaultDuotone,
    "light": TrashCanClockIconLightDuotone,
    "regular": TrashCanClockIconRegularDuotone,
    "thin": TrashCanClockIconThinDuotone,
  },
  "sharp": {
    "light": TrashCanClockIconLightSharp,
    "regular": TrashCanClockIconRegularSharp,
    "solid": TrashCanClockIconSolidSharp,
    "thin": TrashCanClockIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrashCanClockIconLightSharpDuotone,
    "regular": TrashCanClockIconRegularSharpDuotone,
    "solid": TrashCanClockIconSolidSharpDuotone,
    "thin": TrashCanClockIconThinSharpDuotone,
  },
};

export const TrashCanClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrashCanListIconLight as TrashCanListIconLightClassic, TrashCanListIconRegular as TrashCanListIconRegularClassic, TrashCanListIconSolid as TrashCanListIconSolidClassic, TrashCanListIconThin as TrashCanListIconThinClassic } from "../static/classic/t.js";
import { TrashCanListIconDefault as TrashCanListIconDefaultDuotone, TrashCanListIconLight as TrashCanListIconLightDuotone, TrashCanListIconRegular as TrashCanListIconRegularDuotone, TrashCanListIconThin as TrashCanListIconThinDuotone } from "../static/duotone/t.js";
import { TrashCanListIconLight as TrashCanListIconLightSharp, TrashCanListIconRegular as TrashCanListIconRegularSharp, TrashCanListIconSolid as TrashCanListIconSolidSharp, TrashCanListIconThin as TrashCanListIconThinSharp } from "../static/sharp/t.js";
import { TrashCanListIconLight as TrashCanListIconLightSharpDuotone, TrashCanListIconRegular as TrashCanListIconRegularSharpDuotone, TrashCanListIconSolid as TrashCanListIconSolidSharpDuotone, TrashCanListIconThin as TrashCanListIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrashCanListIconLightClassic,
    "regular": TrashCanListIconRegularClassic,
    "solid": TrashCanListIconSolidClassic,
    "thin": TrashCanListIconThinClassic,
  },
  "duotone": {
    "default": TrashCanListIconDefaultDuotone,
    "light": TrashCanListIconLightDuotone,
    "regular": TrashCanListIconRegularDuotone,
    "thin": TrashCanListIconThinDuotone,
  },
  "sharp": {
    "light": TrashCanListIconLightSharp,
    "regular": TrashCanListIconRegularSharp,
    "solid": TrashCanListIconSolidSharp,
    "thin": TrashCanListIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrashCanListIconLightSharpDuotone,
    "regular": TrashCanListIconRegularSharpDuotone,
    "solid": TrashCanListIconSolidSharpDuotone,
    "thin": TrashCanListIconThinSharpDuotone,
  },
};

export const TrashCanListIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

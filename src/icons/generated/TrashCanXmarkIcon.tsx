import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrashCanXmarkIconLight as TrashCanXmarkIconLightClassic, TrashCanXmarkIconRegular as TrashCanXmarkIconRegularClassic, TrashCanXmarkIconSolid as TrashCanXmarkIconSolidClassic, TrashCanXmarkIconThin as TrashCanXmarkIconThinClassic } from "../static/classic/t.js";
import { TrashCanXmarkIconDefault as TrashCanXmarkIconDefaultDuotone, TrashCanXmarkIconLight as TrashCanXmarkIconLightDuotone, TrashCanXmarkIconRegular as TrashCanXmarkIconRegularDuotone, TrashCanXmarkIconThin as TrashCanXmarkIconThinDuotone } from "../static/duotone/t.js";
import { TrashCanXmarkIconLight as TrashCanXmarkIconLightSharp, TrashCanXmarkIconRegular as TrashCanXmarkIconRegularSharp, TrashCanXmarkIconSolid as TrashCanXmarkIconSolidSharp, TrashCanXmarkIconThin as TrashCanXmarkIconThinSharp } from "../static/sharp/t.js";
import { TrashCanXmarkIconLight as TrashCanXmarkIconLightSharpDuotone, TrashCanXmarkIconRegular as TrashCanXmarkIconRegularSharpDuotone, TrashCanXmarkIconSolid as TrashCanXmarkIconSolidSharpDuotone, TrashCanXmarkIconThin as TrashCanXmarkIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrashCanXmarkIconLightClassic,
    "regular": TrashCanXmarkIconRegularClassic,
    "solid": TrashCanXmarkIconSolidClassic,
    "thin": TrashCanXmarkIconThinClassic,
  },
  "duotone": {
    "default": TrashCanXmarkIconDefaultDuotone,
    "light": TrashCanXmarkIconLightDuotone,
    "regular": TrashCanXmarkIconRegularDuotone,
    "thin": TrashCanXmarkIconThinDuotone,
  },
  "sharp": {
    "light": TrashCanXmarkIconLightSharp,
    "regular": TrashCanXmarkIconRegularSharp,
    "solid": TrashCanXmarkIconSolidSharp,
    "thin": TrashCanXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrashCanXmarkIconLightSharpDuotone,
    "regular": TrashCanXmarkIconRegularSharpDuotone,
    "solid": TrashCanXmarkIconSolidSharpDuotone,
    "thin": TrashCanXmarkIconThinSharpDuotone,
  },
};

export const TrashCanXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

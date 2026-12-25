import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrashCanArrowUpIconLight as TrashCanArrowUpIconLightClassic, TrashCanArrowUpIconRegular as TrashCanArrowUpIconRegularClassic, TrashCanArrowUpIconSolid as TrashCanArrowUpIconSolidClassic, TrashCanArrowUpIconThin as TrashCanArrowUpIconThinClassic } from "../static/classic/t.js";
import { TrashCanArrowUpIconDefault as TrashCanArrowUpIconDefaultDuotone, TrashCanArrowUpIconLight as TrashCanArrowUpIconLightDuotone, TrashCanArrowUpIconRegular as TrashCanArrowUpIconRegularDuotone, TrashCanArrowUpIconThin as TrashCanArrowUpIconThinDuotone } from "../static/duotone/t.js";
import { TrashCanArrowUpIconLight as TrashCanArrowUpIconLightSharp, TrashCanArrowUpIconRegular as TrashCanArrowUpIconRegularSharp, TrashCanArrowUpIconSolid as TrashCanArrowUpIconSolidSharp, TrashCanArrowUpIconThin as TrashCanArrowUpIconThinSharp } from "../static/sharp/t.js";
import { TrashCanArrowUpIconLight as TrashCanArrowUpIconLightSharpDuotone, TrashCanArrowUpIconRegular as TrashCanArrowUpIconRegularSharpDuotone, TrashCanArrowUpIconSolid as TrashCanArrowUpIconSolidSharpDuotone, TrashCanArrowUpIconThin as TrashCanArrowUpIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrashCanArrowUpIconLightClassic,
    "regular": TrashCanArrowUpIconRegularClassic,
    "solid": TrashCanArrowUpIconSolidClassic,
    "thin": TrashCanArrowUpIconThinClassic,
  },
  "duotone": {
    "default": TrashCanArrowUpIconDefaultDuotone,
    "light": TrashCanArrowUpIconLightDuotone,
    "regular": TrashCanArrowUpIconRegularDuotone,
    "thin": TrashCanArrowUpIconThinDuotone,
  },
  "sharp": {
    "light": TrashCanArrowUpIconLightSharp,
    "regular": TrashCanArrowUpIconRegularSharp,
    "solid": TrashCanArrowUpIconSolidSharp,
    "thin": TrashCanArrowUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrashCanArrowUpIconLightSharpDuotone,
    "regular": TrashCanArrowUpIconRegularSharpDuotone,
    "solid": TrashCanArrowUpIconSolidSharpDuotone,
    "thin": TrashCanArrowUpIconThinSharpDuotone,
  },
};

export const TrashCanArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

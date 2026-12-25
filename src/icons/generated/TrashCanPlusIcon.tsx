import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrashCanPlusIconLight as TrashCanPlusIconLightClassic, TrashCanPlusIconRegular as TrashCanPlusIconRegularClassic, TrashCanPlusIconSolid as TrashCanPlusIconSolidClassic, TrashCanPlusIconThin as TrashCanPlusIconThinClassic } from "../static/classic/t.js";
import { TrashCanPlusIconDefault as TrashCanPlusIconDefaultDuotone, TrashCanPlusIconLight as TrashCanPlusIconLightDuotone, TrashCanPlusIconRegular as TrashCanPlusIconRegularDuotone, TrashCanPlusIconThin as TrashCanPlusIconThinDuotone } from "../static/duotone/t.js";
import { TrashCanPlusIconLight as TrashCanPlusIconLightSharp, TrashCanPlusIconRegular as TrashCanPlusIconRegularSharp, TrashCanPlusIconSolid as TrashCanPlusIconSolidSharp, TrashCanPlusIconThin as TrashCanPlusIconThinSharp } from "../static/sharp/t.js";
import { TrashCanPlusIconLight as TrashCanPlusIconLightSharpDuotone, TrashCanPlusIconRegular as TrashCanPlusIconRegularSharpDuotone, TrashCanPlusIconSolid as TrashCanPlusIconSolidSharpDuotone, TrashCanPlusIconThin as TrashCanPlusIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrashCanPlusIconLightClassic,
    "regular": TrashCanPlusIconRegularClassic,
    "solid": TrashCanPlusIconSolidClassic,
    "thin": TrashCanPlusIconThinClassic,
  },
  "duotone": {
    "default": TrashCanPlusIconDefaultDuotone,
    "light": TrashCanPlusIconLightDuotone,
    "regular": TrashCanPlusIconRegularDuotone,
    "thin": TrashCanPlusIconThinDuotone,
  },
  "sharp": {
    "light": TrashCanPlusIconLightSharp,
    "regular": TrashCanPlusIconRegularSharp,
    "solid": TrashCanPlusIconSolidSharp,
    "thin": TrashCanPlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrashCanPlusIconLightSharpDuotone,
    "regular": TrashCanPlusIconRegularSharpDuotone,
    "solid": TrashCanPlusIconSolidSharpDuotone,
    "thin": TrashCanPlusIconThinSharpDuotone,
  },
};

export const TrashCanPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

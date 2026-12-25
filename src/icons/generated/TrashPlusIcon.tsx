import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrashPlusIconLight as TrashPlusIconLightClassic, TrashPlusIconRegular as TrashPlusIconRegularClassic, TrashPlusIconSolid as TrashPlusIconSolidClassic, TrashPlusIconThin as TrashPlusIconThinClassic } from "../static/classic/t.js";
import { TrashPlusIconDefault as TrashPlusIconDefaultDuotone, TrashPlusIconLight as TrashPlusIconLightDuotone, TrashPlusIconRegular as TrashPlusIconRegularDuotone, TrashPlusIconThin as TrashPlusIconThinDuotone } from "../static/duotone/t.js";
import { TrashPlusIconLight as TrashPlusIconLightSharp, TrashPlusIconRegular as TrashPlusIconRegularSharp, TrashPlusIconSolid as TrashPlusIconSolidSharp, TrashPlusIconThin as TrashPlusIconThinSharp } from "../static/sharp/t.js";
import { TrashPlusIconLight as TrashPlusIconLightSharpDuotone, TrashPlusIconRegular as TrashPlusIconRegularSharpDuotone, TrashPlusIconSolid as TrashPlusIconSolidSharpDuotone, TrashPlusIconThin as TrashPlusIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrashPlusIconLightClassic,
    "regular": TrashPlusIconRegularClassic,
    "solid": TrashPlusIconSolidClassic,
    "thin": TrashPlusIconThinClassic,
  },
  "duotone": {
    "default": TrashPlusIconDefaultDuotone,
    "light": TrashPlusIconLightDuotone,
    "regular": TrashPlusIconRegularDuotone,
    "thin": TrashPlusIconThinDuotone,
  },
  "sharp": {
    "light": TrashPlusIconLightSharp,
    "regular": TrashPlusIconRegularSharp,
    "solid": TrashPlusIconSolidSharp,
    "thin": TrashPlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrashPlusIconLightSharpDuotone,
    "regular": TrashPlusIconRegularSharpDuotone,
    "solid": TrashPlusIconSolidSharpDuotone,
    "thin": TrashPlusIconThinSharpDuotone,
  },
};

export const TrashPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

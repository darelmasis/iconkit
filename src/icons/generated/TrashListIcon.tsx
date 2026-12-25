import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrashListIconLight as TrashListIconLightClassic, TrashListIconRegular as TrashListIconRegularClassic, TrashListIconSolid as TrashListIconSolidClassic, TrashListIconThin as TrashListIconThinClassic } from "../static/classic/t.js";
import { TrashListIconDefault as TrashListIconDefaultDuotone, TrashListIconLight as TrashListIconLightDuotone, TrashListIconRegular as TrashListIconRegularDuotone, TrashListIconThin as TrashListIconThinDuotone } from "../static/duotone/t.js";
import { TrashListIconLight as TrashListIconLightSharp, TrashListIconRegular as TrashListIconRegularSharp, TrashListIconSolid as TrashListIconSolidSharp, TrashListIconThin as TrashListIconThinSharp } from "../static/sharp/t.js";
import { TrashListIconLight as TrashListIconLightSharpDuotone, TrashListIconRegular as TrashListIconRegularSharpDuotone, TrashListIconSolid as TrashListIconSolidSharpDuotone, TrashListIconThin as TrashListIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrashListIconLightClassic,
    "regular": TrashListIconRegularClassic,
    "solid": TrashListIconSolidClassic,
    "thin": TrashListIconThinClassic,
  },
  "duotone": {
    "default": TrashListIconDefaultDuotone,
    "light": TrashListIconLightDuotone,
    "regular": TrashListIconRegularDuotone,
    "thin": TrashListIconThinDuotone,
  },
  "sharp": {
    "light": TrashListIconLightSharp,
    "regular": TrashListIconRegularSharp,
    "solid": TrashListIconSolidSharp,
    "thin": TrashListIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrashListIconLightSharpDuotone,
    "regular": TrashListIconRegularSharpDuotone,
    "solid": TrashListIconSolidSharpDuotone,
    "thin": TrashListIconThinSharpDuotone,
  },
};

export const TrashListIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

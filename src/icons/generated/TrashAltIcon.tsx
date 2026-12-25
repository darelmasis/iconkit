import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrashAltIconLight as TrashAltIconLightClassic, TrashAltIconRegular as TrashAltIconRegularClassic, TrashAltIconSolid as TrashAltIconSolidClassic, TrashAltIconThin as TrashAltIconThinClassic } from "../static/classic/t.js";
import { TrashAltIconDefault as TrashAltIconDefaultDuotone, TrashAltIconLight as TrashAltIconLightDuotone, TrashAltIconRegular as TrashAltIconRegularDuotone, TrashAltIconThin as TrashAltIconThinDuotone } from "../static/duotone/t.js";
import { TrashAltIconLight as TrashAltIconLightSharp, TrashAltIconRegular as TrashAltIconRegularSharp, TrashAltIconSolid as TrashAltIconSolidSharp, TrashAltIconThin as TrashAltIconThinSharp } from "../static/sharp/t.js";
import { TrashAltIconLight as TrashAltIconLightSharpDuotone, TrashAltIconRegular as TrashAltIconRegularSharpDuotone, TrashAltIconSolid as TrashAltIconSolidSharpDuotone, TrashAltIconThin as TrashAltIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrashAltIconLightClassic,
    "regular": TrashAltIconRegularClassic,
    "solid": TrashAltIconSolidClassic,
    "thin": TrashAltIconThinClassic,
  },
  "duotone": {
    "default": TrashAltIconDefaultDuotone,
    "light": TrashAltIconLightDuotone,
    "regular": TrashAltIconRegularDuotone,
    "thin": TrashAltIconThinDuotone,
  },
  "sharp": {
    "light": TrashAltIconLightSharp,
    "regular": TrashAltIconRegularSharp,
    "solid": TrashAltIconSolidSharp,
    "thin": TrashAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrashAltIconLightSharpDuotone,
    "regular": TrashAltIconRegularSharpDuotone,
    "solid": TrashAltIconSolidSharpDuotone,
    "thin": TrashAltIconThinSharpDuotone,
  },
};

export const TrashAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

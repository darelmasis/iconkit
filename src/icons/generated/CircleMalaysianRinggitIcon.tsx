import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleMalaysianRinggitIconLight as CircleMalaysianRinggitIconLightClassic, CircleMalaysianRinggitIconRegular as CircleMalaysianRinggitIconRegularClassic, CircleMalaysianRinggitIconSolid as CircleMalaysianRinggitIconSolidClassic, CircleMalaysianRinggitIconThin as CircleMalaysianRinggitIconThinClassic } from "../static/classic/c.js";
import { CircleMalaysianRinggitIconDefault as CircleMalaysianRinggitIconDefaultDuotone, CircleMalaysianRinggitIconLight as CircleMalaysianRinggitIconLightDuotone, CircleMalaysianRinggitIconRegular as CircleMalaysianRinggitIconRegularDuotone, CircleMalaysianRinggitIconThin as CircleMalaysianRinggitIconThinDuotone } from "../static/duotone/c.js";
import { CircleMalaysianRinggitIconLight as CircleMalaysianRinggitIconLightSharp, CircleMalaysianRinggitIconRegular as CircleMalaysianRinggitIconRegularSharp, CircleMalaysianRinggitIconSolid as CircleMalaysianRinggitIconSolidSharp, CircleMalaysianRinggitIconThin as CircleMalaysianRinggitIconThinSharp } from "../static/sharp/c.js";
import { CircleMalaysianRinggitIconLight as CircleMalaysianRinggitIconLightSharpDuotone, CircleMalaysianRinggitIconRegular as CircleMalaysianRinggitIconRegularSharpDuotone, CircleMalaysianRinggitIconSolid as CircleMalaysianRinggitIconSolidSharpDuotone, CircleMalaysianRinggitIconThin as CircleMalaysianRinggitIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleMalaysianRinggitIconLightClassic,
    "regular": CircleMalaysianRinggitIconRegularClassic,
    "solid": CircleMalaysianRinggitIconSolidClassic,
    "thin": CircleMalaysianRinggitIconThinClassic,
  },
  "duotone": {
    "default": CircleMalaysianRinggitIconDefaultDuotone,
    "light": CircleMalaysianRinggitIconLightDuotone,
    "regular": CircleMalaysianRinggitIconRegularDuotone,
    "thin": CircleMalaysianRinggitIconThinDuotone,
  },
  "sharp": {
    "light": CircleMalaysianRinggitIconLightSharp,
    "regular": CircleMalaysianRinggitIconRegularSharp,
    "solid": CircleMalaysianRinggitIconSolidSharp,
    "thin": CircleMalaysianRinggitIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleMalaysianRinggitIconLightSharpDuotone,
    "regular": CircleMalaysianRinggitIconRegularSharpDuotone,
    "solid": CircleMalaysianRinggitIconSolidSharpDuotone,
    "thin": CircleMalaysianRinggitIconThinSharpDuotone,
  },
};

export const CircleMalaysianRinggitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

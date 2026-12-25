import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TombstoneAltIconLight as TombstoneAltIconLightClassic, TombstoneAltIconRegular as TombstoneAltIconRegularClassic, TombstoneAltIconSolid as TombstoneAltIconSolidClassic, TombstoneAltIconThin as TombstoneAltIconThinClassic } from "../static/classic/t.js";
import { TombstoneAltIconDefault as TombstoneAltIconDefaultDuotone, TombstoneAltIconLight as TombstoneAltIconLightDuotone, TombstoneAltIconRegular as TombstoneAltIconRegularDuotone, TombstoneAltIconThin as TombstoneAltIconThinDuotone } from "../static/duotone/t.js";
import { TombstoneAltIconLight as TombstoneAltIconLightSharp, TombstoneAltIconRegular as TombstoneAltIconRegularSharp, TombstoneAltIconSolid as TombstoneAltIconSolidSharp, TombstoneAltIconThin as TombstoneAltIconThinSharp } from "../static/sharp/t.js";
import { TombstoneAltIconLight as TombstoneAltIconLightSharpDuotone, TombstoneAltIconRegular as TombstoneAltIconRegularSharpDuotone, TombstoneAltIconSolid as TombstoneAltIconSolidSharpDuotone, TombstoneAltIconThin as TombstoneAltIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TombstoneAltIconLightClassic,
    "regular": TombstoneAltIconRegularClassic,
    "solid": TombstoneAltIconSolidClassic,
    "thin": TombstoneAltIconThinClassic,
  },
  "duotone": {
    "default": TombstoneAltIconDefaultDuotone,
    "light": TombstoneAltIconLightDuotone,
    "regular": TombstoneAltIconRegularDuotone,
    "thin": TombstoneAltIconThinDuotone,
  },
  "sharp": {
    "light": TombstoneAltIconLightSharp,
    "regular": TombstoneAltIconRegularSharp,
    "solid": TombstoneAltIconSolidSharp,
    "thin": TombstoneAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": TombstoneAltIconLightSharpDuotone,
    "regular": TombstoneAltIconRegularSharpDuotone,
    "solid": TombstoneAltIconSolidSharpDuotone,
    "thin": TombstoneAltIconThinSharpDuotone,
  },
};

export const TombstoneAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

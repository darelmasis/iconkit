import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TombstoneIconLight as TombstoneIconLightClassic, TombstoneIconRegular as TombstoneIconRegularClassic, TombstoneIconSolid as TombstoneIconSolidClassic, TombstoneIconThin as TombstoneIconThinClassic } from "../static/classic/t.js";
import { TombstoneIconDefault as TombstoneIconDefaultDuotone, TombstoneIconLight as TombstoneIconLightDuotone, TombstoneIconRegular as TombstoneIconRegularDuotone, TombstoneIconThin as TombstoneIconThinDuotone } from "../static/duotone/t.js";
import { TombstoneIconLight as TombstoneIconLightSharp, TombstoneIconRegular as TombstoneIconRegularSharp, TombstoneIconSolid as TombstoneIconSolidSharp, TombstoneIconThin as TombstoneIconThinSharp } from "../static/sharp/t.js";
import { TombstoneIconLight as TombstoneIconLightSharpDuotone, TombstoneIconRegular as TombstoneIconRegularSharpDuotone, TombstoneIconSolid as TombstoneIconSolidSharpDuotone, TombstoneIconThin as TombstoneIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TombstoneIconLightClassic,
    "regular": TombstoneIconRegularClassic,
    "solid": TombstoneIconSolidClassic,
    "thin": TombstoneIconThinClassic,
  },
  "duotone": {
    "default": TombstoneIconDefaultDuotone,
    "light": TombstoneIconLightDuotone,
    "regular": TombstoneIconRegularDuotone,
    "thin": TombstoneIconThinDuotone,
  },
  "sharp": {
    "light": TombstoneIconLightSharp,
    "regular": TombstoneIconRegularSharp,
    "solid": TombstoneIconSolidSharp,
    "thin": TombstoneIconThinSharp,
  },
  "sharp-duotone": {
    "light": TombstoneIconLightSharpDuotone,
    "regular": TombstoneIconRegularSharpDuotone,
    "solid": TombstoneIconSolidSharpDuotone,
    "thin": TombstoneIconThinSharpDuotone,
  },
};

export const TombstoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

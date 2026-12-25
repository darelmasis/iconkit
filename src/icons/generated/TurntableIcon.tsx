import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TurntableIconLight as TurntableIconLightClassic, TurntableIconRegular as TurntableIconRegularClassic, TurntableIconSolid as TurntableIconSolidClassic, TurntableIconThin as TurntableIconThinClassic } from "../static/classic/t.js";
import { TurntableIconDefault as TurntableIconDefaultDuotone, TurntableIconLight as TurntableIconLightDuotone, TurntableIconRegular as TurntableIconRegularDuotone, TurntableIconThin as TurntableIconThinDuotone } from "../static/duotone/t.js";
import { TurntableIconLight as TurntableIconLightSharp, TurntableIconRegular as TurntableIconRegularSharp, TurntableIconSolid as TurntableIconSolidSharp, TurntableIconThin as TurntableIconThinSharp } from "../static/sharp/t.js";
import { TurntableIconLight as TurntableIconLightSharpDuotone, TurntableIconRegular as TurntableIconRegularSharpDuotone, TurntableIconSolid as TurntableIconSolidSharpDuotone, TurntableIconThin as TurntableIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TurntableIconLightClassic,
    "regular": TurntableIconRegularClassic,
    "solid": TurntableIconSolidClassic,
    "thin": TurntableIconThinClassic,
  },
  "duotone": {
    "default": TurntableIconDefaultDuotone,
    "light": TurntableIconLightDuotone,
    "regular": TurntableIconRegularDuotone,
    "thin": TurntableIconThinDuotone,
  },
  "sharp": {
    "light": TurntableIconLightSharp,
    "regular": TurntableIconRegularSharp,
    "solid": TurntableIconSolidSharp,
    "thin": TurntableIconThinSharp,
  },
  "sharp-duotone": {
    "light": TurntableIconLightSharpDuotone,
    "regular": TurntableIconRegularSharpDuotone,
    "solid": TurntableIconSolidSharpDuotone,
    "thin": TurntableIconThinSharpDuotone,
  },
};

export const TurntableIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

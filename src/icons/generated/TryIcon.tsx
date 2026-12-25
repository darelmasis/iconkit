import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TryIconLight as TryIconLightClassic, TryIconRegular as TryIconRegularClassic, TryIconSolid as TryIconSolidClassic, TryIconThin as TryIconThinClassic } from "../static/classic/t.js";
import { TryIconDefault as TryIconDefaultDuotone, TryIconLight as TryIconLightDuotone, TryIconRegular as TryIconRegularDuotone, TryIconThin as TryIconThinDuotone } from "../static/duotone/t.js";
import { TryIconLight as TryIconLightSharp, TryIconRegular as TryIconRegularSharp, TryIconSolid as TryIconSolidSharp, TryIconThin as TryIconThinSharp } from "../static/sharp/t.js";
import { TryIconLight as TryIconLightSharpDuotone, TryIconRegular as TryIconRegularSharpDuotone, TryIconSolid as TryIconSolidSharpDuotone, TryIconThin as TryIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TryIconLightClassic,
    "regular": TryIconRegularClassic,
    "solid": TryIconSolidClassic,
    "thin": TryIconThinClassic,
  },
  "duotone": {
    "default": TryIconDefaultDuotone,
    "light": TryIconLightDuotone,
    "regular": TryIconRegularDuotone,
    "thin": TryIconThinDuotone,
  },
  "sharp": {
    "light": TryIconLightSharp,
    "regular": TryIconRegularSharp,
    "solid": TryIconSolidSharp,
    "thin": TryIconThinSharp,
  },
  "sharp-duotone": {
    "light": TryIconLightSharpDuotone,
    "regular": TryIconRegularSharpDuotone,
    "solid": TryIconSolidSharpDuotone,
    "thin": TryIconThinSharpDuotone,
  },
};

export const TryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

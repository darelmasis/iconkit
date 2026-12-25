import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TacoIconLight as TacoIconLightClassic, TacoIconRegular as TacoIconRegularClassic, TacoIconSolid as TacoIconSolidClassic, TacoIconThin as TacoIconThinClassic } from "../static/classic/t.js";
import { TacoIconDefault as TacoIconDefaultDuotone, TacoIconLight as TacoIconLightDuotone, TacoIconRegular as TacoIconRegularDuotone, TacoIconThin as TacoIconThinDuotone } from "../static/duotone/t.js";
import { TacoIconLight as TacoIconLightSharp, TacoIconRegular as TacoIconRegularSharp, TacoIconSolid as TacoIconSolidSharp, TacoIconThin as TacoIconThinSharp } from "../static/sharp/t.js";
import { TacoIconLight as TacoIconLightSharpDuotone, TacoIconRegular as TacoIconRegularSharpDuotone, TacoIconSolid as TacoIconSolidSharpDuotone, TacoIconThin as TacoIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TacoIconLightClassic,
    "regular": TacoIconRegularClassic,
    "solid": TacoIconSolidClassic,
    "thin": TacoIconThinClassic,
  },
  "duotone": {
    "default": TacoIconDefaultDuotone,
    "light": TacoIconLightDuotone,
    "regular": TacoIconRegularDuotone,
    "thin": TacoIconThinDuotone,
  },
  "sharp": {
    "light": TacoIconLightSharp,
    "regular": TacoIconRegularSharp,
    "solid": TacoIconSolidSharp,
    "thin": TacoIconThinSharp,
  },
  "sharp-duotone": {
    "light": TacoIconLightSharpDuotone,
    "regular": TacoIconRegularSharpDuotone,
    "solid": TacoIconSolidSharpDuotone,
    "thin": TacoIconThinSharpDuotone,
  },
};

export const TacoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

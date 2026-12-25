import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TentIconLight as TentIconLightClassic, TentIconRegular as TentIconRegularClassic, TentIconSolid as TentIconSolidClassic, TentIconThin as TentIconThinClassic } from "../static/classic/t.js";
import { TentIconDefault as TentIconDefaultDuotone, TentIconLight as TentIconLightDuotone, TentIconRegular as TentIconRegularDuotone, TentIconThin as TentIconThinDuotone } from "../static/duotone/t.js";
import { TentIconLight as TentIconLightSharp, TentIconRegular as TentIconRegularSharp, TentIconSolid as TentIconSolidSharp, TentIconThin as TentIconThinSharp } from "../static/sharp/t.js";
import { TentIconLight as TentIconLightSharpDuotone, TentIconRegular as TentIconRegularSharpDuotone, TentIconSolid as TentIconSolidSharpDuotone, TentIconThin as TentIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TentIconLightClassic,
    "regular": TentIconRegularClassic,
    "solid": TentIconSolidClassic,
    "thin": TentIconThinClassic,
  },
  "duotone": {
    "default": TentIconDefaultDuotone,
    "light": TentIconLightDuotone,
    "regular": TentIconRegularDuotone,
    "thin": TentIconThinDuotone,
  },
  "sharp": {
    "light": TentIconLightSharp,
    "regular": TentIconRegularSharp,
    "solid": TentIconSolidSharp,
    "thin": TentIconThinSharp,
  },
  "sharp-duotone": {
    "light": TentIconLightSharpDuotone,
    "regular": TentIconRegularSharpDuotone,
    "solid": TentIconSolidSharpDuotone,
    "thin": TentIconThinSharpDuotone,
  },
};

export const TentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

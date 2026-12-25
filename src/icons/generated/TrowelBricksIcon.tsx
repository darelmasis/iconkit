import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrowelBricksIconLight as TrowelBricksIconLightClassic, TrowelBricksIconRegular as TrowelBricksIconRegularClassic, TrowelBricksIconSolid as TrowelBricksIconSolidClassic, TrowelBricksIconThin as TrowelBricksIconThinClassic } from "../static/classic/t.js";
import { TrowelBricksIconDefault as TrowelBricksIconDefaultDuotone, TrowelBricksIconLight as TrowelBricksIconLightDuotone, TrowelBricksIconRegular as TrowelBricksIconRegularDuotone, TrowelBricksIconThin as TrowelBricksIconThinDuotone } from "../static/duotone/t.js";
import { TrowelBricksIconLight as TrowelBricksIconLightSharp, TrowelBricksIconRegular as TrowelBricksIconRegularSharp, TrowelBricksIconSolid as TrowelBricksIconSolidSharp, TrowelBricksIconThin as TrowelBricksIconThinSharp } from "../static/sharp/t.js";
import { TrowelBricksIconLight as TrowelBricksIconLightSharpDuotone, TrowelBricksIconRegular as TrowelBricksIconRegularSharpDuotone, TrowelBricksIconSolid as TrowelBricksIconSolidSharpDuotone, TrowelBricksIconThin as TrowelBricksIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrowelBricksIconLightClassic,
    "regular": TrowelBricksIconRegularClassic,
    "solid": TrowelBricksIconSolidClassic,
    "thin": TrowelBricksIconThinClassic,
  },
  "duotone": {
    "default": TrowelBricksIconDefaultDuotone,
    "light": TrowelBricksIconLightDuotone,
    "regular": TrowelBricksIconRegularDuotone,
    "thin": TrowelBricksIconThinDuotone,
  },
  "sharp": {
    "light": TrowelBricksIconLightSharp,
    "regular": TrowelBricksIconRegularSharp,
    "solid": TrowelBricksIconSolidSharp,
    "thin": TrowelBricksIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrowelBricksIconLightSharpDuotone,
    "regular": TrowelBricksIconRegularSharpDuotone,
    "solid": TrowelBricksIconSolidSharpDuotone,
    "thin": TrowelBricksIconThinSharpDuotone,
  },
};

export const TrowelBricksIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

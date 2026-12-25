import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TurtleIconLight as TurtleIconLightClassic, TurtleIconRegular as TurtleIconRegularClassic, TurtleIconSolid as TurtleIconSolidClassic, TurtleIconThin as TurtleIconThinClassic } from "../static/classic/t.js";
import { TurtleIconDefault as TurtleIconDefaultDuotone, TurtleIconLight as TurtleIconLightDuotone, TurtleIconRegular as TurtleIconRegularDuotone, TurtleIconThin as TurtleIconThinDuotone } from "../static/duotone/t.js";
import { TurtleIconLight as TurtleIconLightSharp, TurtleIconRegular as TurtleIconRegularSharp, TurtleIconSolid as TurtleIconSolidSharp, TurtleIconThin as TurtleIconThinSharp } from "../static/sharp/t.js";
import { TurtleIconLight as TurtleIconLightSharpDuotone, TurtleIconRegular as TurtleIconRegularSharpDuotone, TurtleIconSolid as TurtleIconSolidSharpDuotone, TurtleIconThin as TurtleIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TurtleIconLightClassic,
    "regular": TurtleIconRegularClassic,
    "solid": TurtleIconSolidClassic,
    "thin": TurtleIconThinClassic,
  },
  "duotone": {
    "default": TurtleIconDefaultDuotone,
    "light": TurtleIconLightDuotone,
    "regular": TurtleIconRegularDuotone,
    "thin": TurtleIconThinDuotone,
  },
  "sharp": {
    "light": TurtleIconLightSharp,
    "regular": TurtleIconRegularSharp,
    "solid": TurtleIconSolidSharp,
    "thin": TurtleIconThinSharp,
  },
  "sharp-duotone": {
    "light": TurtleIconLightSharpDuotone,
    "regular": TurtleIconRegularSharpDuotone,
    "solid": TurtleIconSolidSharpDuotone,
    "thin": TurtleIconThinSharpDuotone,
  },
};

export const TurtleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

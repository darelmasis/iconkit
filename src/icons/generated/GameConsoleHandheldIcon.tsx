import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GameConsoleHandheldIconLight as GameConsoleHandheldIconLightClassic, GameConsoleHandheldIconRegular as GameConsoleHandheldIconRegularClassic, GameConsoleHandheldIconSolid as GameConsoleHandheldIconSolidClassic, GameConsoleHandheldIconThin as GameConsoleHandheldIconThinClassic } from "../static/classic/g.js";
import { GameConsoleHandheldIconDefault as GameConsoleHandheldIconDefaultDuotone, GameConsoleHandheldIconLight as GameConsoleHandheldIconLightDuotone, GameConsoleHandheldIconRegular as GameConsoleHandheldIconRegularDuotone, GameConsoleHandheldIconThin as GameConsoleHandheldIconThinDuotone } from "../static/duotone/g.js";
import { GameConsoleHandheldIconRegular as GameConsoleHandheldIconRegularPixel } from "../static/pixel/g.js";
import { GameConsoleHandheldIconLight as GameConsoleHandheldIconLightSharp, GameConsoleHandheldIconRegular as GameConsoleHandheldIconRegularSharp, GameConsoleHandheldIconSolid as GameConsoleHandheldIconSolidSharp, GameConsoleHandheldIconThin as GameConsoleHandheldIconThinSharp } from "../static/sharp/g.js";
import { GameConsoleHandheldIconLight as GameConsoleHandheldIconLightSharpDuotone, GameConsoleHandheldIconRegular as GameConsoleHandheldIconRegularSharpDuotone, GameConsoleHandheldIconSolid as GameConsoleHandheldIconSolidSharpDuotone, GameConsoleHandheldIconThin as GameConsoleHandheldIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GameConsoleHandheldIconLightClassic,
    "regular": GameConsoleHandheldIconRegularClassic,
    "solid": GameConsoleHandheldIconSolidClassic,
    "thin": GameConsoleHandheldIconThinClassic,
  },
  "duotone": {
    "default": GameConsoleHandheldIconDefaultDuotone,
    "light": GameConsoleHandheldIconLightDuotone,
    "regular": GameConsoleHandheldIconRegularDuotone,
    "thin": GameConsoleHandheldIconThinDuotone,
  },
  "pixel": {
    "regular": GameConsoleHandheldIconRegularPixel,
  },
  "sharp": {
    "light": GameConsoleHandheldIconLightSharp,
    "regular": GameConsoleHandheldIconRegularSharp,
    "solid": GameConsoleHandheldIconSolidSharp,
    "thin": GameConsoleHandheldIconThinSharp,
  },
  "sharp-duotone": {
    "light": GameConsoleHandheldIconLightSharpDuotone,
    "regular": GameConsoleHandheldIconRegularSharpDuotone,
    "solid": GameConsoleHandheldIconSolidSharpDuotone,
    "thin": GameConsoleHandheldIconThinSharpDuotone,
  },
};

export const GameConsoleHandheldIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

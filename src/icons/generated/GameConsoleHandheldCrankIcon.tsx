import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GameConsoleHandheldCrankIconLight as GameConsoleHandheldCrankIconLightClassic, GameConsoleHandheldCrankIconRegular as GameConsoleHandheldCrankIconRegularClassic, GameConsoleHandheldCrankIconSolid as GameConsoleHandheldCrankIconSolidClassic, GameConsoleHandheldCrankIconThin as GameConsoleHandheldCrankIconThinClassic } from "../static/classic/g.js";
import { GameConsoleHandheldCrankIconDefault as GameConsoleHandheldCrankIconDefaultDuotone, GameConsoleHandheldCrankIconLight as GameConsoleHandheldCrankIconLightDuotone, GameConsoleHandheldCrankIconRegular as GameConsoleHandheldCrankIconRegularDuotone, GameConsoleHandheldCrankIconThin as GameConsoleHandheldCrankIconThinDuotone } from "../static/duotone/g.js";
import { GameConsoleHandheldCrankIconRegular as GameConsoleHandheldCrankIconRegularPixel } from "../static/pixel/g.js";
import { GameConsoleHandheldCrankIconLight as GameConsoleHandheldCrankIconLightSharp, GameConsoleHandheldCrankIconRegular as GameConsoleHandheldCrankIconRegularSharp, GameConsoleHandheldCrankIconSolid as GameConsoleHandheldCrankIconSolidSharp, GameConsoleHandheldCrankIconThin as GameConsoleHandheldCrankIconThinSharp } from "../static/sharp/g.js";
import { GameConsoleHandheldCrankIconLight as GameConsoleHandheldCrankIconLightSharpDuotone, GameConsoleHandheldCrankIconRegular as GameConsoleHandheldCrankIconRegularSharpDuotone, GameConsoleHandheldCrankIconSolid as GameConsoleHandheldCrankIconSolidSharpDuotone, GameConsoleHandheldCrankIconThin as GameConsoleHandheldCrankIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GameConsoleHandheldCrankIconLightClassic,
    "regular": GameConsoleHandheldCrankIconRegularClassic,
    "solid": GameConsoleHandheldCrankIconSolidClassic,
    "thin": GameConsoleHandheldCrankIconThinClassic,
  },
  "duotone": {
    "default": GameConsoleHandheldCrankIconDefaultDuotone,
    "light": GameConsoleHandheldCrankIconLightDuotone,
    "regular": GameConsoleHandheldCrankIconRegularDuotone,
    "thin": GameConsoleHandheldCrankIconThinDuotone,
  },
  "pixel": {
    "regular": GameConsoleHandheldCrankIconRegularPixel,
  },
  "sharp": {
    "light": GameConsoleHandheldCrankIconLightSharp,
    "regular": GameConsoleHandheldCrankIconRegularSharp,
    "solid": GameConsoleHandheldCrankIconSolidSharp,
    "thin": GameConsoleHandheldCrankIconThinSharp,
  },
  "sharp-duotone": {
    "light": GameConsoleHandheldCrankIconLightSharpDuotone,
    "regular": GameConsoleHandheldCrankIconRegularSharpDuotone,
    "solid": GameConsoleHandheldCrankIconSolidSharpDuotone,
    "thin": GameConsoleHandheldCrankIconThinSharpDuotone,
  },
};

export const GameConsoleHandheldCrankIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

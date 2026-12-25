import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { IslandTreePalmIconLight as IslandTreePalmIconLightClassic, IslandTreePalmIconRegular as IslandTreePalmIconRegularClassic, IslandTreePalmIconSolid as IslandTreePalmIconSolidClassic, IslandTreePalmIconThin as IslandTreePalmIconThinClassic } from "../static/classic/i.js";
import { IslandTreePalmIconDefault as IslandTreePalmIconDefaultDuotone, IslandTreePalmIconLight as IslandTreePalmIconLightDuotone, IslandTreePalmIconRegular as IslandTreePalmIconRegularDuotone, IslandTreePalmIconThin as IslandTreePalmIconThinDuotone } from "../static/duotone/i.js";
import { IslandTreePalmIconLight as IslandTreePalmIconLightSharp, IslandTreePalmIconRegular as IslandTreePalmIconRegularSharp, IslandTreePalmIconSolid as IslandTreePalmIconSolidSharp, IslandTreePalmIconThin as IslandTreePalmIconThinSharp } from "../static/sharp/i.js";
import { IslandTreePalmIconLight as IslandTreePalmIconLightSharpDuotone, IslandTreePalmIconRegular as IslandTreePalmIconRegularSharpDuotone, IslandTreePalmIconSolid as IslandTreePalmIconSolidSharpDuotone, IslandTreePalmIconThin as IslandTreePalmIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": IslandTreePalmIconLightClassic,
    "regular": IslandTreePalmIconRegularClassic,
    "solid": IslandTreePalmIconSolidClassic,
    "thin": IslandTreePalmIconThinClassic,
  },
  "duotone": {
    "default": IslandTreePalmIconDefaultDuotone,
    "light": IslandTreePalmIconLightDuotone,
    "regular": IslandTreePalmIconRegularDuotone,
    "thin": IslandTreePalmIconThinDuotone,
  },
  "sharp": {
    "light": IslandTreePalmIconLightSharp,
    "regular": IslandTreePalmIconRegularSharp,
    "solid": IslandTreePalmIconSolidSharp,
    "thin": IslandTreePalmIconThinSharp,
  },
  "sharp-duotone": {
    "light": IslandTreePalmIconLightSharpDuotone,
    "regular": IslandTreePalmIconRegularSharpDuotone,
    "solid": IslandTreePalmIconSolidSharpDuotone,
    "thin": IslandTreePalmIconThinSharpDuotone,
  },
};

export const IslandTreePalmIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

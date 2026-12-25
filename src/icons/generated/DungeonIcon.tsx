import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DungeonIconLight as DungeonIconLightClassic, DungeonIconRegular as DungeonIconRegularClassic, DungeonIconSolid as DungeonIconSolidClassic, DungeonIconThin as DungeonIconThinClassic } from "../static/classic/d.js";
import { DungeonIconDefault as DungeonIconDefaultDuotone, DungeonIconLight as DungeonIconLightDuotone, DungeonIconRegular as DungeonIconRegularDuotone, DungeonIconThin as DungeonIconThinDuotone } from "../static/duotone/d.js";
import { DungeonIconLight as DungeonIconLightSharp, DungeonIconRegular as DungeonIconRegularSharp, DungeonIconSolid as DungeonIconSolidSharp, DungeonIconThin as DungeonIconThinSharp } from "../static/sharp/d.js";
import { DungeonIconLight as DungeonIconLightSharpDuotone, DungeonIconRegular as DungeonIconRegularSharpDuotone, DungeonIconSolid as DungeonIconSolidSharpDuotone, DungeonIconThin as DungeonIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DungeonIconLightClassic,
    "regular": DungeonIconRegularClassic,
    "solid": DungeonIconSolidClassic,
    "thin": DungeonIconThinClassic,
  },
  "duotone": {
    "default": DungeonIconDefaultDuotone,
    "light": DungeonIconLightDuotone,
    "regular": DungeonIconRegularDuotone,
    "thin": DungeonIconThinDuotone,
  },
  "sharp": {
    "light": DungeonIconLightSharp,
    "regular": DungeonIconRegularSharp,
    "solid": DungeonIconSolidSharp,
    "thin": DungeonIconThinSharp,
  },
  "sharp-duotone": {
    "light": DungeonIconLightSharpDuotone,
    "regular": DungeonIconRegularSharpDuotone,
    "solid": DungeonIconSolidSharpDuotone,
    "thin": DungeonIconThinSharpDuotone,
  },
};

export const DungeonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BowlScoopIconLight as BowlScoopIconLightClassic, BowlScoopIconRegular as BowlScoopIconRegularClassic, BowlScoopIconSolid as BowlScoopIconSolidClassic, BowlScoopIconThin as BowlScoopIconThinClassic } from "../static/classic/b.js";
import { BowlScoopIconDefault as BowlScoopIconDefaultDuotone, BowlScoopIconLight as BowlScoopIconLightDuotone, BowlScoopIconRegular as BowlScoopIconRegularDuotone, BowlScoopIconThin as BowlScoopIconThinDuotone } from "../static/duotone/b.js";
import { BowlScoopIconLight as BowlScoopIconLightSharp, BowlScoopIconRegular as BowlScoopIconRegularSharp, BowlScoopIconSolid as BowlScoopIconSolidSharp, BowlScoopIconThin as BowlScoopIconThinSharp } from "../static/sharp/b.js";
import { BowlScoopIconLight as BowlScoopIconLightSharpDuotone, BowlScoopIconRegular as BowlScoopIconRegularSharpDuotone, BowlScoopIconSolid as BowlScoopIconSolidSharpDuotone, BowlScoopIconThin as BowlScoopIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BowlScoopIconLightClassic,
    "regular": BowlScoopIconRegularClassic,
    "solid": BowlScoopIconSolidClassic,
    "thin": BowlScoopIconThinClassic,
  },
  "duotone": {
    "default": BowlScoopIconDefaultDuotone,
    "light": BowlScoopIconLightDuotone,
    "regular": BowlScoopIconRegularDuotone,
    "thin": BowlScoopIconThinDuotone,
  },
  "sharp": {
    "light": BowlScoopIconLightSharp,
    "regular": BowlScoopIconRegularSharp,
    "solid": BowlScoopIconSolidSharp,
    "thin": BowlScoopIconThinSharp,
  },
  "sharp-duotone": {
    "light": BowlScoopIconLightSharpDuotone,
    "regular": BowlScoopIconRegularSharpDuotone,
    "solid": BowlScoopIconSolidSharpDuotone,
    "thin": BowlScoopIconThinSharpDuotone,
  },
};

export const BowlScoopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

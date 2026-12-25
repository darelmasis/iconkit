import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BowlHotIconLight as BowlHotIconLightClassic, BowlHotIconRegular as BowlHotIconRegularClassic, BowlHotIconSolid as BowlHotIconSolidClassic, BowlHotIconThin as BowlHotIconThinClassic } from "../static/classic/b.js";
import { BowlHotIconDefault as BowlHotIconDefaultDuotone, BowlHotIconLight as BowlHotIconLightDuotone, BowlHotIconRegular as BowlHotIconRegularDuotone, BowlHotIconThin as BowlHotIconThinDuotone } from "../static/duotone/b.js";
import { BowlHotIconLight as BowlHotIconLightSharp, BowlHotIconRegular as BowlHotIconRegularSharp, BowlHotIconSolid as BowlHotIconSolidSharp, BowlHotIconThin as BowlHotIconThinSharp } from "../static/sharp/b.js";
import { BowlHotIconLight as BowlHotIconLightSharpDuotone, BowlHotIconRegular as BowlHotIconRegularSharpDuotone, BowlHotIconSolid as BowlHotIconSolidSharpDuotone, BowlHotIconThin as BowlHotIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BowlHotIconLightClassic,
    "regular": BowlHotIconRegularClassic,
    "solid": BowlHotIconSolidClassic,
    "thin": BowlHotIconThinClassic,
  },
  "duotone": {
    "default": BowlHotIconDefaultDuotone,
    "light": BowlHotIconLightDuotone,
    "regular": BowlHotIconRegularDuotone,
    "thin": BowlHotIconThinDuotone,
  },
  "sharp": {
    "light": BowlHotIconLightSharp,
    "regular": BowlHotIconRegularSharp,
    "solid": BowlHotIconSolidSharp,
    "thin": BowlHotIconThinSharp,
  },
  "sharp-duotone": {
    "light": BowlHotIconLightSharpDuotone,
    "regular": BowlHotIconRegularSharpDuotone,
    "solid": BowlHotIconSolidSharpDuotone,
    "thin": BowlHotIconThinSharpDuotone,
  },
};

export const BowlHotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

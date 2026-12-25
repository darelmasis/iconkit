import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareKipIconLight as SquareKipIconLightClassic, SquareKipIconRegular as SquareKipIconRegularClassic, SquareKipIconSolid as SquareKipIconSolidClassic, SquareKipIconThin as SquareKipIconThinClassic } from "../static/classic/s.js";
import { SquareKipIconDefault as SquareKipIconDefaultDuotone, SquareKipIconLight as SquareKipIconLightDuotone, SquareKipIconRegular as SquareKipIconRegularDuotone, SquareKipIconThin as SquareKipIconThinDuotone } from "../static/duotone/s.js";
import { SquareKipIconLight as SquareKipIconLightSharp, SquareKipIconRegular as SquareKipIconRegularSharp, SquareKipIconSolid as SquareKipIconSolidSharp, SquareKipIconThin as SquareKipIconThinSharp } from "../static/sharp/s.js";
import { SquareKipIconLight as SquareKipIconLightSharpDuotone, SquareKipIconRegular as SquareKipIconRegularSharpDuotone, SquareKipIconSolid as SquareKipIconSolidSharpDuotone, SquareKipIconThin as SquareKipIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareKipIconLightClassic,
    "regular": SquareKipIconRegularClassic,
    "solid": SquareKipIconSolidClassic,
    "thin": SquareKipIconThinClassic,
  },
  "duotone": {
    "default": SquareKipIconDefaultDuotone,
    "light": SquareKipIconLightDuotone,
    "regular": SquareKipIconRegularDuotone,
    "thin": SquareKipIconThinDuotone,
  },
  "sharp": {
    "light": SquareKipIconLightSharp,
    "regular": SquareKipIconRegularSharp,
    "solid": SquareKipIconSolidSharp,
    "thin": SquareKipIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareKipIconLightSharpDuotone,
    "regular": SquareKipIconRegularSharpDuotone,
    "solid": SquareKipIconSolidSharpDuotone,
    "thin": SquareKipIconThinSharpDuotone,
  },
};

export const SquareKipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

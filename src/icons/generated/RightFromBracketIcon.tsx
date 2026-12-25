import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RightFromBracketIconLight as RightFromBracketIconLightClassic, RightFromBracketIconRegular as RightFromBracketIconRegularClassic, RightFromBracketIconSolid as RightFromBracketIconSolidClassic, RightFromBracketIconThin as RightFromBracketIconThinClassic } from "../static/classic/r.js";
import { RightFromBracketIconDefault as RightFromBracketIconDefaultDuotone, RightFromBracketIconLight as RightFromBracketIconLightDuotone, RightFromBracketIconRegular as RightFromBracketIconRegularDuotone, RightFromBracketIconThin as RightFromBracketIconThinDuotone } from "../static/duotone/r.js";
import { RightFromBracketIconLight as RightFromBracketIconLightSharp, RightFromBracketIconRegular as RightFromBracketIconRegularSharp, RightFromBracketIconSolid as RightFromBracketIconSolidSharp, RightFromBracketIconThin as RightFromBracketIconThinSharp } from "../static/sharp/r.js";
import { RightFromBracketIconLight as RightFromBracketIconLightSharpDuotone, RightFromBracketIconRegular as RightFromBracketIconRegularSharpDuotone, RightFromBracketIconSolid as RightFromBracketIconSolidSharpDuotone, RightFromBracketIconThin as RightFromBracketIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RightFromBracketIconLightClassic,
    "regular": RightFromBracketIconRegularClassic,
    "solid": RightFromBracketIconSolidClassic,
    "thin": RightFromBracketIconThinClassic,
  },
  "duotone": {
    "default": RightFromBracketIconDefaultDuotone,
    "light": RightFromBracketIconLightDuotone,
    "regular": RightFromBracketIconRegularDuotone,
    "thin": RightFromBracketIconThinDuotone,
  },
  "sharp": {
    "light": RightFromBracketIconLightSharp,
    "regular": RightFromBracketIconRegularSharp,
    "solid": RightFromBracketIconSolidSharp,
    "thin": RightFromBracketIconThinSharp,
  },
  "sharp-duotone": {
    "light": RightFromBracketIconLightSharpDuotone,
    "regular": RightFromBracketIconRegularSharpDuotone,
    "solid": RightFromBracketIconSolidSharpDuotone,
    "thin": RightFromBracketIconThinSharpDuotone,
  },
};

export const RightFromBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

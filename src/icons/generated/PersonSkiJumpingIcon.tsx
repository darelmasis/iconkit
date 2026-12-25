import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonSkiJumpingIconLight as PersonSkiJumpingIconLightClassic, PersonSkiJumpingIconRegular as PersonSkiJumpingIconRegularClassic, PersonSkiJumpingIconSolid as PersonSkiJumpingIconSolidClassic, PersonSkiJumpingIconThin as PersonSkiJumpingIconThinClassic } from "../static/classic/p.js";
import { PersonSkiJumpingIconDefault as PersonSkiJumpingIconDefaultDuotone, PersonSkiJumpingIconLight as PersonSkiJumpingIconLightDuotone, PersonSkiJumpingIconRegular as PersonSkiJumpingIconRegularDuotone, PersonSkiJumpingIconThin as PersonSkiJumpingIconThinDuotone } from "../static/duotone/p.js";
import { PersonSkiJumpingIconLight as PersonSkiJumpingIconLightSharp, PersonSkiJumpingIconRegular as PersonSkiJumpingIconRegularSharp, PersonSkiJumpingIconSolid as PersonSkiJumpingIconSolidSharp, PersonSkiJumpingIconThin as PersonSkiJumpingIconThinSharp } from "../static/sharp/p.js";
import { PersonSkiJumpingIconLight as PersonSkiJumpingIconLightSharpDuotone, PersonSkiJumpingIconRegular as PersonSkiJumpingIconRegularSharpDuotone, PersonSkiJumpingIconSolid as PersonSkiJumpingIconSolidSharpDuotone, PersonSkiJumpingIconThin as PersonSkiJumpingIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonSkiJumpingIconLightClassic,
    "regular": PersonSkiJumpingIconRegularClassic,
    "solid": PersonSkiJumpingIconSolidClassic,
    "thin": PersonSkiJumpingIconThinClassic,
  },
  "duotone": {
    "default": PersonSkiJumpingIconDefaultDuotone,
    "light": PersonSkiJumpingIconLightDuotone,
    "regular": PersonSkiJumpingIconRegularDuotone,
    "thin": PersonSkiJumpingIconThinDuotone,
  },
  "sharp": {
    "light": PersonSkiJumpingIconLightSharp,
    "regular": PersonSkiJumpingIconRegularSharp,
    "solid": PersonSkiJumpingIconSolidSharp,
    "thin": PersonSkiJumpingIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonSkiJumpingIconLightSharpDuotone,
    "regular": PersonSkiJumpingIconRegularSharpDuotone,
    "solid": PersonSkiJumpingIconSolidSharpDuotone,
    "thin": PersonSkiJumpingIconThinSharpDuotone,
  },
};

export const PersonSkiJumpingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

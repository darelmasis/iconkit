import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonSeatIconLight as PersonSeatIconLightClassic, PersonSeatIconRegular as PersonSeatIconRegularClassic, PersonSeatIconSolid as PersonSeatIconSolidClassic, PersonSeatIconThin as PersonSeatIconThinClassic } from "../static/classic/p.js";
import { PersonSeatIconDefault as PersonSeatIconDefaultDuotone, PersonSeatIconLight as PersonSeatIconLightDuotone, PersonSeatIconRegular as PersonSeatIconRegularDuotone, PersonSeatIconThin as PersonSeatIconThinDuotone } from "../static/duotone/p.js";
import { PersonSeatIconLight as PersonSeatIconLightSharp, PersonSeatIconRegular as PersonSeatIconRegularSharp, PersonSeatIconSolid as PersonSeatIconSolidSharp, PersonSeatIconThin as PersonSeatIconThinSharp } from "../static/sharp/p.js";
import { PersonSeatIconLight as PersonSeatIconLightSharpDuotone, PersonSeatIconRegular as PersonSeatIconRegularSharpDuotone, PersonSeatIconSolid as PersonSeatIconSolidSharpDuotone, PersonSeatIconThin as PersonSeatIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonSeatIconLightClassic,
    "regular": PersonSeatIconRegularClassic,
    "solid": PersonSeatIconSolidClassic,
    "thin": PersonSeatIconThinClassic,
  },
  "duotone": {
    "default": PersonSeatIconDefaultDuotone,
    "light": PersonSeatIconLightDuotone,
    "regular": PersonSeatIconRegularDuotone,
    "thin": PersonSeatIconThinDuotone,
  },
  "sharp": {
    "light": PersonSeatIconLightSharp,
    "regular": PersonSeatIconRegularSharp,
    "solid": PersonSeatIconSolidSharp,
    "thin": PersonSeatIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonSeatIconLightSharpDuotone,
    "regular": PersonSeatIconRegularSharpDuotone,
    "solid": PersonSeatIconSolidSharpDuotone,
    "thin": PersonSeatIconThinSharpDuotone,
  },
};

export const PersonSeatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

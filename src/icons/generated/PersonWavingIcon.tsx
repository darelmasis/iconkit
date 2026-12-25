import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonWavingIconLight as PersonWavingIconLightClassic, PersonWavingIconRegular as PersonWavingIconRegularClassic, PersonWavingIconSolid as PersonWavingIconSolidClassic, PersonWavingIconThin as PersonWavingIconThinClassic } from "../static/classic/p.js";
import { PersonWavingIconDefault as PersonWavingIconDefaultDuotone, PersonWavingIconLight as PersonWavingIconLightDuotone, PersonWavingIconRegular as PersonWavingIconRegularDuotone, PersonWavingIconThin as PersonWavingIconThinDuotone } from "../static/duotone/p.js";
import { PersonWavingIconLight as PersonWavingIconLightSharp, PersonWavingIconRegular as PersonWavingIconRegularSharp, PersonWavingIconSolid as PersonWavingIconSolidSharp, PersonWavingIconThin as PersonWavingIconThinSharp } from "../static/sharp/p.js";
import { PersonWavingIconLight as PersonWavingIconLightSharpDuotone, PersonWavingIconRegular as PersonWavingIconRegularSharpDuotone, PersonWavingIconSolid as PersonWavingIconSolidSharpDuotone, PersonWavingIconThin as PersonWavingIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonWavingIconLightClassic,
    "regular": PersonWavingIconRegularClassic,
    "solid": PersonWavingIconSolidClassic,
    "thin": PersonWavingIconThinClassic,
  },
  "duotone": {
    "default": PersonWavingIconDefaultDuotone,
    "light": PersonWavingIconLightDuotone,
    "regular": PersonWavingIconRegularDuotone,
    "thin": PersonWavingIconThinDuotone,
  },
  "sharp": {
    "light": PersonWavingIconLightSharp,
    "regular": PersonWavingIconRegularSharp,
    "solid": PersonWavingIconSolidSharp,
    "thin": PersonWavingIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonWavingIconLightSharpDuotone,
    "regular": PersonWavingIconRegularSharpDuotone,
    "solid": PersonWavingIconSolidSharpDuotone,
    "thin": PersonWavingIconThinSharpDuotone,
  },
};

export const PersonWavingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

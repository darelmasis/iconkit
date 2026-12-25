import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BagSeedlingIconLight as BagSeedlingIconLightClassic, BagSeedlingIconRegular as BagSeedlingIconRegularClassic, BagSeedlingIconSolid as BagSeedlingIconSolidClassic, BagSeedlingIconThin as BagSeedlingIconThinClassic } from "../static/classic/b.js";
import { BagSeedlingIconDefault as BagSeedlingIconDefaultDuotone, BagSeedlingIconLight as BagSeedlingIconLightDuotone, BagSeedlingIconRegular as BagSeedlingIconRegularDuotone, BagSeedlingIconThin as BagSeedlingIconThinDuotone } from "../static/duotone/b.js";
import { BagSeedlingIconLight as BagSeedlingIconLightSharp, BagSeedlingIconRegular as BagSeedlingIconRegularSharp, BagSeedlingIconSolid as BagSeedlingIconSolidSharp, BagSeedlingIconThin as BagSeedlingIconThinSharp } from "../static/sharp/b.js";
import { BagSeedlingIconLight as BagSeedlingIconLightSharpDuotone, BagSeedlingIconRegular as BagSeedlingIconRegularSharpDuotone, BagSeedlingIconSolid as BagSeedlingIconSolidSharpDuotone, BagSeedlingIconThin as BagSeedlingIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BagSeedlingIconLightClassic,
    "regular": BagSeedlingIconRegularClassic,
    "solid": BagSeedlingIconSolidClassic,
    "thin": BagSeedlingIconThinClassic,
  },
  "duotone": {
    "default": BagSeedlingIconDefaultDuotone,
    "light": BagSeedlingIconLightDuotone,
    "regular": BagSeedlingIconRegularDuotone,
    "thin": BagSeedlingIconThinDuotone,
  },
  "sharp": {
    "light": BagSeedlingIconLightSharp,
    "regular": BagSeedlingIconRegularSharp,
    "solid": BagSeedlingIconSolidSharp,
    "thin": BagSeedlingIconThinSharp,
  },
  "sharp-duotone": {
    "light": BagSeedlingIconLightSharpDuotone,
    "regular": BagSeedlingIconRegularSharpDuotone,
    "solid": BagSeedlingIconSolidSharpDuotone,
    "thin": BagSeedlingIconThinSharpDuotone,
  },
};

export const BagSeedlingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

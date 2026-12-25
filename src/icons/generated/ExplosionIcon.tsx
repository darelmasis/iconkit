import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ExplosionIconLight as ExplosionIconLightClassic, ExplosionIconRegular as ExplosionIconRegularClassic, ExplosionIconSolid as ExplosionIconSolidClassic, ExplosionIconThin as ExplosionIconThinClassic } from "../static/classic/e.js";
import { ExplosionIconDefault as ExplosionIconDefaultDuotone, ExplosionIconLight as ExplosionIconLightDuotone, ExplosionIconRegular as ExplosionIconRegularDuotone, ExplosionIconThin as ExplosionIconThinDuotone } from "../static/duotone/e.js";
import { ExplosionIconLight as ExplosionIconLightSharp, ExplosionIconRegular as ExplosionIconRegularSharp, ExplosionIconSolid as ExplosionIconSolidSharp, ExplosionIconThin as ExplosionIconThinSharp } from "../static/sharp/e.js";
import { ExplosionIconLight as ExplosionIconLightSharpDuotone, ExplosionIconRegular as ExplosionIconRegularSharpDuotone, ExplosionIconSolid as ExplosionIconSolidSharpDuotone, ExplosionIconThin as ExplosionIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ExplosionIconLightClassic,
    "regular": ExplosionIconRegularClassic,
    "solid": ExplosionIconSolidClassic,
    "thin": ExplosionIconThinClassic,
  },
  "duotone": {
    "default": ExplosionIconDefaultDuotone,
    "light": ExplosionIconLightDuotone,
    "regular": ExplosionIconRegularDuotone,
    "thin": ExplosionIconThinDuotone,
  },
  "sharp": {
    "light": ExplosionIconLightSharp,
    "regular": ExplosionIconRegularSharp,
    "solid": ExplosionIconSolidSharp,
    "thin": ExplosionIconThinSharp,
  },
  "sharp-duotone": {
    "light": ExplosionIconLightSharpDuotone,
    "regular": ExplosionIconRegularSharpDuotone,
    "solid": ExplosionIconSolidSharpDuotone,
    "thin": ExplosionIconThinSharpDuotone,
  },
};

export const ExplosionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

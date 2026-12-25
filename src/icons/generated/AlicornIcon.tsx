import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AlicornIconLight as AlicornIconLightClassic, AlicornIconRegular as AlicornIconRegularClassic, AlicornIconSolid as AlicornIconSolidClassic, AlicornIconThin as AlicornIconThinClassic } from "../static/classic/a.js";
import { AlicornIconDefault as AlicornIconDefaultDuotone, AlicornIconLight as AlicornIconLightDuotone, AlicornIconRegular as AlicornIconRegularDuotone, AlicornIconThin as AlicornIconThinDuotone } from "../static/duotone/a.js";
import { AlicornIconLight as AlicornIconLightSharp, AlicornIconRegular as AlicornIconRegularSharp, AlicornIconSolid as AlicornIconSolidSharp, AlicornIconThin as AlicornIconThinSharp } from "../static/sharp/a.js";
import { AlicornIconLight as AlicornIconLightSharpDuotone, AlicornIconRegular as AlicornIconRegularSharpDuotone, AlicornIconSolid as AlicornIconSolidSharpDuotone, AlicornIconThin as AlicornIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AlicornIconLightClassic,
    "regular": AlicornIconRegularClassic,
    "solid": AlicornIconSolidClassic,
    "thin": AlicornIconThinClassic,
  },
  "duotone": {
    "default": AlicornIconDefaultDuotone,
    "light": AlicornIconLightDuotone,
    "regular": AlicornIconRegularDuotone,
    "thin": AlicornIconThinDuotone,
  },
  "sharp": {
    "light": AlicornIconLightSharp,
    "regular": AlicornIconRegularSharp,
    "solid": AlicornIconSolidSharp,
    "thin": AlicornIconThinSharp,
  },
  "sharp-duotone": {
    "light": AlicornIconLightSharpDuotone,
    "regular": AlicornIconRegularSharpDuotone,
    "solid": AlicornIconSolidSharpDuotone,
    "thin": AlicornIconThinSharpDuotone,
  },
};

export const AlicornIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

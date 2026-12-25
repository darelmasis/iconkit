import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonFromPortalIconLight as PersonFromPortalIconLightClassic, PersonFromPortalIconRegular as PersonFromPortalIconRegularClassic, PersonFromPortalIconSolid as PersonFromPortalIconSolidClassic, PersonFromPortalIconThin as PersonFromPortalIconThinClassic } from "../static/classic/p.js";
import { PersonFromPortalIconDefault as PersonFromPortalIconDefaultDuotone, PersonFromPortalIconLight as PersonFromPortalIconLightDuotone, PersonFromPortalIconRegular as PersonFromPortalIconRegularDuotone, PersonFromPortalIconThin as PersonFromPortalIconThinDuotone } from "../static/duotone/p.js";
import { PersonFromPortalIconLight as PersonFromPortalIconLightSharp, PersonFromPortalIconRegular as PersonFromPortalIconRegularSharp, PersonFromPortalIconSolid as PersonFromPortalIconSolidSharp, PersonFromPortalIconThin as PersonFromPortalIconThinSharp } from "../static/sharp/p.js";
import { PersonFromPortalIconLight as PersonFromPortalIconLightSharpDuotone, PersonFromPortalIconRegular as PersonFromPortalIconRegularSharpDuotone, PersonFromPortalIconSolid as PersonFromPortalIconSolidSharpDuotone, PersonFromPortalIconThin as PersonFromPortalIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonFromPortalIconLightClassic,
    "regular": PersonFromPortalIconRegularClassic,
    "solid": PersonFromPortalIconSolidClassic,
    "thin": PersonFromPortalIconThinClassic,
  },
  "duotone": {
    "default": PersonFromPortalIconDefaultDuotone,
    "light": PersonFromPortalIconLightDuotone,
    "regular": PersonFromPortalIconRegularDuotone,
    "thin": PersonFromPortalIconThinDuotone,
  },
  "sharp": {
    "light": PersonFromPortalIconLightSharp,
    "regular": PersonFromPortalIconRegularSharp,
    "solid": PersonFromPortalIconSolidSharp,
    "thin": PersonFromPortalIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonFromPortalIconLightSharpDuotone,
    "regular": PersonFromPortalIconRegularSharpDuotone,
    "solid": PersonFromPortalIconSolidSharpDuotone,
    "thin": PersonFromPortalIconThinSharpDuotone,
  },
};

export const PersonFromPortalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
